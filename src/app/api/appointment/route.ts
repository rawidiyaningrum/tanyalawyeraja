import { NextRequest, NextResponse } from 'next/server';
import { createAppointment } from '@/lib/session-store';

export const dynamic = 'force-dynamic';

function isPhoneValid(value: string): boolean {
  const digits = value.replace(/[^\d]/g, '');
  return digits.length >= 9 && digits.length <= 15;
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json().catch(() => null);

    const fullName = typeof body?.fullName === 'string' ? body.fullName.trim() : '';
    const phoneNumber = typeof body?.phoneNumber === 'string' ? body.phoneNumber.trim() : '';
    const email = typeof body?.email === 'string' ? body.email.trim() : '';
    const legalArea = typeof body?.legalArea === 'string' ? body.legalArea.trim() : '';
    const caseDescription =
      typeof body?.caseDescription === 'string' ? body.caseDescription.trim() : '';
    const preferredDate = typeof body?.preferredDate === 'string' ? body.preferredDate.trim() : '';
    const preferredMethod =
      typeof body?.preferredMethod === 'string' ? body.preferredMethod.trim() : 'office_meeting';
    const sessionId = typeof body?.sessionId === 'string' ? body.sessionId.trim() : '';

    if (fullName.length < 2) {
      return NextResponse.json({ error: 'Nama lengkap perlu diisi.' }, { status: 400 });
    }
    if (!isPhoneValid(phoneNumber)) {
      return NextResponse.json({ error: 'Nomor telepon tidak valid.' }, { status: 400 });
    }
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ error: 'Alamat email tidak valid.' }, { status: 400 });
    }
    if (!legalArea) {
      return NextResponse.json({ error: 'Pilih bidang hukum yang paling dekat.' }, { status: 400 });
    }
    if (caseDescription.length < 20) {
      return NextResponse.json(
        { error: 'Uraikan perkara Anda sedikit lebih lengkap (minimal 20 karakter).' },
        { status: 400 }
      );
    }
    if (caseDescription.length > 4000) {
      return NextResponse.json({ error: 'Uraian perkara terlalu panjang.' }, { status: 400 });
    }

    const reference = await createAppointment({
      fullName,
      phoneNumber,
      email,
      legalArea,
      caseDescription,
      preferredDate,
      preferredMethod,
      sessionId,
    });

    return NextResponse.json({
      ok: true,
      reference,
      message:
        'Permohonan jadwal telah kami terima. Tim kami akan menghubungi Anda pada hari kerja berikutnya untuk mengonfirmasi waktu.',
    });
  } catch (error) {
    console.error('Appointment API error:', error);
    return NextResponse.json(
      { error: 'Permohonan tidak dapat diproses saat ini. Silakan hubungi kami melalui telepon.' },
      { status: 500 }
    );
  }
}
