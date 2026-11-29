#!/usr/bin/env bash
# =============================================================================
#  Kusuma Nusantara Law Office — Skrip deploy serbaguna
#  Untuk VPS berbasis Linux (Ubuntu/Debian/CentOS).
#
#  Pemakaian:
#     ./deploy.sh              # deploy / update penuh (git pull + build + run)
#     ./deploy.sh update       # sama dengan di atas
#     ./deploy.sh restart      # restart kontainer tanpa build ulang
#     ./deploy.sh logs         # lihat log aplikasi
#     ./deploy.sh backup       # cadangkan basis data
#     ./deploy.sh restore <f>  # pulihkan basis data dari berkas cadangan
#     ./deploy.sh status       # status kontainer
#     ./deploy.sh down         # hentikan seluruh layanan
#     ./deploy.sh reset        # hentikan dan hapus volume data (BERBAHAYA)
#
#  Prasyarat: git, docker, docker compose (plugin v2). Skrip akan membantu
#  memasang Docker bila belum tersedia pada sistem berbasis apt.
# =============================================================================

set -euo pipefail

# ---------------------------------------------------------------------------
# Konfigurasi
# ---------------------------------------------------------------------------
APP_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
COMPOSE_FILE="docker-compose.yml"
ENV_FILE=".env"
BACKUP_DIR="${APP_DIR}/backups"
COMPOSE_CMD=""

# Warna
C_RESET="\033[0m"; C_INFO="\033[1;34m"; C_OK="\033[1;32m"; C_WARN="\033[1;33m"; C_ERR="\033[1;31m"

log()   { printf "%b[deploy]%b %s\n" "$C_INFO" "$C_RESET" "$1"; }
ok()    { printf "%b[ok]%b %s\n" "$C_OK" "$C_RESET" "$1"; }
warn()  { printf "%b[!]%b %s\n" "$C_WARN" "$C_RESET" "$1"; }
fail()  { printf "%b[error]%b %s\n" "$C_ERR" "$C_RESET" "$1" >&2; exit 1; }

# ---------------------------------------------------------------------------
# Utilitas
# ---------------------------------------------------------------------------
detect_compose() {
  if docker compose version >/dev/null 2>&1; then
    COMPOSE_CMD="docker compose"
  elif command -v docker-compose >/dev/null 2>&1; then
    COMPOSE_CMD="docker-compose"
  else
    fail "Docker Compose tidak ditemukan. Pasang Docker Engine + plugin Compose v2 terlebih dahulu."
  fi
}

require_docker() {
  if ! command -v docker >/dev/null 2>&1; then
    warn "Docker belum terpasang."
    if command -v apt-get >/dev/null 2>&1; then
      log "Mencoba memasang Docker melalui apt (memerlukan sudo)…"
      curl -fsSL https://get.docker.com | sudo sh
      sudo usermod -aG docker "$USER" || true
      ok "Docker terpasang. Bila baru ditambahkan ke grup docker, jalankan ulang skrip ini."
      exit 0
    else
      fail "Pasang Docker secara manual, lalu jalankan ulang skrip ini."
    fi
  fi

  if ! docker info >/dev/null 2>&1; then
    fail "Docker terpasang namun daemon tidak dapat diakses. Pastikan Docker berjalan dan pengguna memiliki izin (grup docker)."
  fi
}

ensure_env() {
  if [ ! -f "$ENV_FILE" ]; then
    if [ -f ".env.example" ]; then
      cp .env.example "$ENV_FILE"
      # Buat password acak untuk PostgreSQL bila masih nilai contoh
      local random_pass
      random_pass="$(head -c 24 /dev/urandom | base64 | tr -dc 'A-Za-z0-9' | head -c 24)"
      if command -v sed >/dev/null 2>&1; then
        sed -i.bak "s|^POSTGRES_PASSWORD=.*|POSTGRES_PASSWORD=${random_pass}|" "$ENV_FILE" && rm -f "${ENV_FILE}.bak"
      fi
      warn "Berkas .env dibuat dari contoh dengan password acak."
      warn "Periksa .env dan sesuaikan bila perlu (mis. kunci API model bahasa)."
    else
      fail "Berkas .env dan .env.example tidak ditemukan."
    fi
  fi

  # Muat variabel agar dapat dipakai skrip
  set -a
  # shellcheck disable=SC1090
  . "$ENV_FILE"
  set +a
}

ensure_dirs() {
  mkdir -p "$BACKUP_DIR"
}

wait_for_db() {
  local retries=40
  log "Menunggu basis data siap…"
  for i in $(seq 1 "$retries"); do
    if $COMPOSE_CMD exec -T db pg_isready -U "${POSTGRES_USER:-kusuma_user}" -d "${POSTGRES_DB:-kusuma_law_db}" >/dev/null 2>&1; then
      ok "Basis data siap."
      return 0
    fi
    sleep 2
  done
  warn "Basis data belum merespons, lanjut dengan peringatan."
}

init_schema() {
  log "Memastikan skema basis data (tabel konsultasi & jadwal)…"
  if $COMPOSE_CMD exec -T app node scripts/init-db.js >/dev/null 2>&1; then
    ok "Skema basis data siap."
  else
    warn "Inisialisasi skema lewat aplikasi tidak berhasil; aplikasi akan mencoba lagi saat dijalankan."
  fi
}

# ---------------------------------------------------------------------------
# Perintah utama
# ---------------------------------------------------------------------------
cmd_deploy() {
  require_docker
  detect_compose
  ensure_env
  ensure_dirs

  if [ -d ".git" ] && command -v git >/dev/null 2>&1; then
    log "Menarik pembaruan dari repositori git…"
    git fetch --all --prune
    local branch
    branch="$(git rev-parse --abbrev-ref HEAD)"
    git pull --ff-only origin "$branch" || warn "git pull dilewati (mungkin tidak ada remote atau terjadi konflik)."
  else
    warn "Direktori ini bukan repositori git. Melewati pembaruan kode."
  fi

  log "Membangun image aplikasi…"
  $COMPOSE_CMD build --pull app

  log "Menjalankan layanan (basis data + aplikasi)…"
  $COMPOSE_CMD up -d db
  wait_for_db
  $COMPOSE_CMD up -d --remove-orphans app
  wait_for_db
  init_schema

  log "Membersihkan image lama…"
  docker image prune -f >/dev/null 2>&1 || true

  ok "Deploy selesai. Aplikasi berjalan."
  print_access
}

cmd_restart() {
  require_docker
  detect_compose
  ensure_env
  $COMPOSE_CMD restart app
  ok "Aplikasi dimulai ulang."
}

cmd_logs() {
  detect_compose
  $COMPOSE_CMD logs -f --tail=200 app
}

cmd_status() {
  detect_compose
  $COMPOSE_CMD ps
}

cmd_down() {
  detect_compose
  $COMPOSE_CMD down
  ok "Seluruh layanan dihentikan (data tetap tersimpan)."
}

cmd_backup() {
  require_docker
  detect_compose
  ensure_env
  ensure_dirs
  local stamp
  stamp="$(date +%Y%m%d-%H%M%S)"
  local out="${BACKUP_DIR}/kusuma_${stamp}.sql"
  log "Mencadangkan basis data ke ${out}…"
  $COMPOSE_CMD exec -T db pg_dump -U "${POSTGRES_USER:-kusuma_user}" "${POSTGRES_DB:-kusuma_law_db}" > "$out"
  ok "Cadangan tersimpan: ${out}"
}

cmd_restore() {
  local file="${1:-}"
  [ -n "$file" ] || fail "Sebutkan berkas cadangan: ./deploy.sh restore backups/namaberkas.sql"
  [ -f "$file" ] || fail "Berkas tidak ditemukan: $file"
  detect_compose
  ensure_env
  log "Memulihkan basis data dari ${file}…"
  $COMPOSE_CMD exec -T db psql -U "${POSTGRES_USER:-kusuma_user}" -d "${POSTGRES_DB:-kusuma_law_db}" < "$file"
  ok "Pemulihan selesai."
}

cmd_reset() {
  detect_compose
  warn "Tindakan ini akan menghapus KONTINER dan VOLUME data PostgreSQL secara permanen."
  read -r -p "Ketik 'HAPUS' untuk melanjutkan: " confirm
  if [ "$confirm" != "HAPUS" ]; then
    warn "Dibatalkan."
    exit 0
  fi
  $COMPOSE_CMD down -v --remove-orphans
  ok "Layanan dan volume data telah dihapus."
}

print_access() {
  local port="${APP_PORT:-3000}"
  printf "\n"
  printf "%bAkses aplikasi:%b http://<alamat-ip-vps>:%s\n" "$C_OK" "$C_RESET" "$port"
  printf "%bPerintah berguna:%b\n" "$C_OK" "$C_RESET"
  printf "  ./deploy.sh logs      # lihat log\n"
  printf "  ./deploy.sh restart   # mulai ulang\n"
  printf "  ./deploy.sh backup    # cadangkan basis data\n"
  printf "  ./deploy.sh status    # status kontainer\n\n"
}

usage() {
  cat <<EOF
Kusuma Nusantara Law Office — skrip deploy

Pemakaian: ./deploy.sh [perintah]

Perintah:
  (kosong) | update   Deploy atau perbarui dari repositori git
  restart             Mulai ulang kontainer aplikasi
  logs                Tampilkan log aplikasi
  status              Tampilkan status kontainer
  backup              Cadangkan basis data PostgreSQL
  restore <berkas>    Pulihkan basis data dari berkas cadangan
  down                Hentikan seluruh layanan
  reset               Hapus kontainer dan volume data (permanen)
  help                Tampilkan bantuan ini
EOF
}

main() {
  local command="${1:-update}"
  case "$command" in
    ""|update|deploy) cmd_deploy ;;
    restart)          cmd_restart ;;
    logs)             cmd_logs ;;
    status)           cmd_status ;;
    backup)           cmd_backup ;;
    restore)          shift || true; cmd_restore "${1:-}" ;;
    down)             cmd_down ;;
    reset)            cmd_reset ;;
    help|-h|--help)   usage ;;
    *)                warn "Perintah tidak dikenal: $command"; usage; exit 1 ;;
  esac
}

main "$@"
