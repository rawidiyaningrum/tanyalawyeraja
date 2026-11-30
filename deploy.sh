#!/usr/bin/env bash
# =============================================================================
#  Kusuma Nusantara Law Office — Skrip deploy & operasional (satu pintu)
#
#  Berjalan di macOS (Docker Desktop) maupun VPS Linux (Ubuntu/Debian/CentOS).
#
#  Pemakaian:
#     ./deploy.sh              # deploy / update penuh (git pull + build + run)
#     ./deploy.sh update       # sama dengan di atas
#     ./deploy.sh build        # build image saja
#     ./deploy.sh up           # jalankan layanan tanpa build
#     ./deploy.sh restart      # restart kontainer aplikasi
#     ./deploy.sh status       # status kontainer
#     ./deploy.sh logs [app|db]# ikuti log (default: app)
#     ./deploy.sh backup       # cadangkan basis data
#     ./deploy.sh restore <f>  # pulihkan basis data dari berkas cadangan
#     ./deploy.sh init         # pastikan skema basis data
#     ./deploy.sh env          # buat .env (pakai --force untuk password baru)
#     ./deploy.sh prune        # hemat storage (build cache + image lama)
#     ./deploy.sh down         # hentikan seluruh layanan
#     ./deploy.sh reset        # hentikan & hapus volume data (BERBAHAYA)
#     ./deploy.sh help
#
#  Prasyarat: git, docker, docker compose (plugin v2). Di Linux, skrip dapat
#  membantu memasang Docker. Di macOS, jalankan Docker Desktop terlebih dahulu.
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
HOST_OS="$(uname -s)"

# Warna
C_RESET="\033[0m"; C_INFO="\033[1;34m"; C_OK="\033[1;32m"; C_WARN="\033[1;33m"; C_ERR="\033[1;31m"

log()  { printf "%b[deploy]%b %s\n" "$C_INFO" "$C_RESET" "$1"; }
ok()   { printf "%b[ok]%b %s\n" "$C_OK" "$C_RESET" "$1"; }
warn() { printf "%b[!]%b %s\n" "$C_WARN" "$C_RESET" "$1"; }
fail() { printf "%b[error]%b %s\n" "$C_ERR" "$C_RESET" "$1" >&2; exit 1; }

# ---------------------------------------------------------------------------
# Utilitas
# ---------------------------------------------------------------------------
is_macos() { [ "$HOST_OS" = "Darwin" ]; }

detect_compose() {
  if docker compose version >/dev/null 2>&1; then
    COMPOSE_CMD="docker compose"
  elif command -v docker-compose >/dev/null 2>&1; then
    COMPOSE_CMD="docker-compose"
  else
    fail "Docker Compose tidak ditemukan. Pasang Docker Engine + plugin Compose v2 terlebih dahulu."
  fi
}

wait_for_daemon() {
  local retries="${1:-30}"
  log "Menunggu daemon Docker siap…"
  local i=0
  while [ "$i" -lt "$retries" ]; do
    if docker info >/dev/null 2>&1; then
      ok "Docker daemon siap."
      return 0
    fi
    i=$((i + 1))
    sleep 2
  done
  return 1
}

require_docker() {
  if ! command -v docker >/dev/null 2>&1; then
    warn "Docker belum terpasang."
    if is_macos; then
      fail "Pasang Docker Desktop dari https://www.docker.com/products/docker-desktop lalu jalankan ulang skrip ini."
    elif command -v apt-get >/dev/null 2>&1; then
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
    if is_macos && command -v open >/dev/null 2>&1; then
      warn "Docker daemon tidak berjalan. Mencoba membuka Docker Desktop…"
      open -a Docker >/dev/null 2>&1 || true
      if wait_for_daemon 45; then
        return 0
      fi
      fail "Docker Desktop belum siap. Buka aplikasinya, tunggu hingga berstatus 'Running', lalu jalankan ulang skrip ini."
    fi
    fail "Docker terpasang namun daemon tidak dapat diakses. Pastikan Docker berjalan dan pengguna memiliki izin (grup docker)."
  fi
}

random_password() {
  if command -v openssl >/dev/null 2>&1; then
    openssl rand -hex 24
  else
    LC_ALL=C tr -dc 'A-Za-z0-9' < /dev/urandom 2>/dev/null | head -c 32 || true
  fi
}

ensure_env() {
  local force="${1:-}"
  if [ "$force" = "force" ] || [ ! -f "$ENV_FILE" ]; then
    [ -f ".env.example" ] || fail "Berkas .env.example tidak ditemukan."
    cp .env.example "$ENV_FILE"
    local pass
    pass="$(random_password)"
    if command -v sed >/dev/null 2>&1; then
      sed -i.bak "s|^POSTGRES_PASSWORD=.*|POSTGRES_PASSWORD=${pass}|" "$ENV_FILE" && rm -f "${ENV_FILE}.bak"
    fi
    ok "Berkas .env dibuat dengan password Postgres acak."
    warn "Periksa .env dan sesuaikan bila perlu (mis. kunci API model bahasa)."
  fi

  # Muat variabel agar dapat dipakai skrip (tahan terhadap baris .env yang cacat)
  set -a
  # shellcheck disable=SC1090
  if ! . "$ENV_FILE" 2>/dev/null; then
    warn "Peringatan saat memuat .env — periksa formatnya (kutip nilai yang mengandung spasi)."
  fi
  set +a
}

ensure_dirs() { mkdir -p "$BACKUP_DIR"; }

wait_for_db() {
  local retries=40
  local i=0
  log "Menunggu basis data siap…"
  while [ "$i" -lt "$retries" ]; do
    if $COMPOSE_CMD exec -T db pg_isready -U "${POSTGRES_USER:-kusuma_user}" -d "${POSTGRES_DB:-kusuma_law_db}" >/dev/null 2>&1; then
      ok "Basis data siap."
      return 0
    fi
    i=$((i + 1))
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

print_access() {
  local port="${APP_PORT:-3000}"
  printf "\n"
  if is_macos; then
    printf "%bAkses aplikasi:%b http://localhost:%s\n" "$C_OK" "$C_RESET" "$port"
  else
    printf "%bAkses aplikasi:%b http://<alamat-ip-vps>:%s\n" "$C_OK" "$C_RESET" "$port"
  fi
  printf "%bPerintah berguna:%b\n" "$C_OK" "$C_RESET"
  printf "  ./deploy.sh logs      # lihat log\n"
  printf "  ./deploy.sh restart   # mulai ulang\n"
  printf "  ./deploy.sh status    # status kontainer\n"
  printf "  ./deploy.sh backup    # cadangkan basis data\n"
  printf "  ./deploy.sh prune     # hemat storage\n\n"
}

# ---------------------------------------------------------------------------
# Perintah utama
# ---------------------------------------------------------------------------
cmd_deploy() {
  require_docker
  detect_compose
  ensure_env
  ensure_dirs

  if [ -d ".git" ] && command -v git >/dev/null 2>&1 && [ -n "$(git remote 2>/dev/null || true)" ]; then
    log "Menarik pembaruan dari repositori git…"
    git fetch --all --prune
    local branch
    branch="$(git rev-parse --abbrev-ref HEAD)"
    git pull --ff-only origin "$branch" || warn "git pull dilewati (mungkin tidak ada remote atau terjadi konflik)."
  else
    warn "Repositori git tanpa remote. Melewati pembaruan kode."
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

cmd_build() {
  require_docker
  detect_compose
  ensure_env
  log "Membangun image aplikasi…"
  $COMPOSE_CMD build --pull app
  ok "Build selesai."
}

cmd_up() {
  require_docker
  detect_compose
  ensure_env
  ensure_dirs
  log "Menjalankan layanan (basis data + aplikasi)…"
  $COMPOSE_CMD up -d
  wait_for_db
  init_schema
  ok "Layanan berjalan."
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
  local svc="${1:-app}"
  $COMPOSE_CMD logs -f --tail=200 "$svc"
}

cmd_status() {
  detect_compose
  $COMPOSE_CMD ps
}

cmd_init() {
  require_docker
  detect_compose
  ensure_env
  init_schema
}

cmd_env() {
  local arg="${1:-}"
  if [ -f "$ENV_FILE" ] && [ "$arg" != "--force" ]; then
    warn "Berkas .env sudah ada. Gunakan './deploy.sh env --force' untuk membuat ulang (password baru)."
    return 0
  fi
  ensure_env force
  ok "Berkas .env dibuat ulang dengan password Postgres acak."
  warn "Catatan: bila volume database sudah berisi data, password baru tidak cocok — jalankan './deploy.sh reset' lebih dulu bila perlu."
}

cmd_prune() {
  require_docker
  detect_compose
  log "Membersihkan build cache…"
  docker builder prune -f || true
  log "Membersihkan image menggantung…"
  docker image prune -f || true
  ok "Pembersihan selesai."
  docker system df || true
}

cmd_backup() {
  require_docker
  detect_compose
  ensure_env
  ensure_dirs
  local stamp out
  stamp="$(date +%Y%m%d-%H%M%S)"
  out="${BACKUP_DIR}/kusuma_${stamp}.sql"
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

cmd_down() {
  detect_compose
  $COMPOSE_CMD down
  ok "Seluruh layanan dihentikan (data tetap tersimpan)."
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

usage() {
  cat <<EOF
Kusuma Nusantara Law Office — skrip deploy (satu pintu)

Pemakaian: ./deploy.sh [perintah]

Perintah:
  (kosong) | update | deploy   Deploy / perbarui (git pull + build + jalankan)
  build                        Build image aplikasi saja
  up | start                   Jalankan layanan tanpa build
  restart                      Mulai ulang kontainer aplikasi
  status | ps                  Tampilkan status kontainer
  logs [app|db]                Ikuti log (default: app)
  backup                       Cadangkan basis data PostgreSQL
  restore <berkas>             Pulihkan basis data dari berkas cadangan
  init | schema                Pastikan skema basis data
  env [--force]                Buat .env (--force untuk password baru)
  prune | clean                Hemat storage (build cache + image lama)
  down | stop                  Hentikan seluruh layanan
  reset                        Hapus kontainer dan volume data (permanen)
  help                         Tampilkan bantuan ini
EOF
}

main() {
  local command="${1:-update}"
  shift || true
  case "$command" in
    ""|update|deploy) cmd_deploy ;;
    build)            cmd_build ;;
    up|start)         cmd_up ;;
    restart)          cmd_restart ;;
    status|ps)        cmd_status ;;
    logs)             cmd_logs "${1:-app}" ;;
    init|schema)      cmd_init ;;
    env)              cmd_env "${1:-}" ;;
    backup)           cmd_backup ;;
    restore)          cmd_restore "${1:-}" ;;
    prune|clean)      cmd_prune ;;
    down|stop)        cmd_down ;;
    reset)            cmd_reset ;;
    help|-h|--help)   usage ;;
    *)                warn "Perintah tidak dikenal: $command"; usage; exit 1 ;;
  esac
}

main "$@"
