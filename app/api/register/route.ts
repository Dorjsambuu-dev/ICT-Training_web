import { NextResponse } from "next/server";

type Body = {
  name?: string;
  phone?: string;
  email?: string;
  organization?: string;
  course?: string;
  message?: string;
};

export async function POST(req: Request) {
  let body: Body;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Буруу хүсэлт" }, { status: 400 });
  }

  const name = body.name?.trim() ?? "";
  const phone = body.phone?.trim() ?? "";
  const email = body.email?.trim() ?? "";

  if (name.length < 2) {
    return NextResponse.json({ error: "Нэрээ оруулна уу" }, { status: 400 });
  }
  if (!/^[0-9+\s-]{6,20}$/.test(phone)) {
    return NextResponse.json(
      { error: "Утасны дугаар буруу байна" },
      { status: 400 },
    );
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json(
      { error: "И-мэйл хаяг буруу байна" },
      { status: 400 },
    );
  }

  // TODO: энд өгөгдлийн сан (MongoDB, PostgreSQL гэх мэт) эсвэл и-мэйл үйлчилгээнд холбоно.
  console.log("[register]", {
    name,
    phone,
    email,
    organization: body.organization?.trim() ?? "",
    course: body.course ?? "",
    message: body.message ?? "",
  });

  return NextResponse.json({ ok: true });
}
