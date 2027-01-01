import { NextResponse } from "next/server";
import certificates from "../../../data/certificates.json";

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id");

  if (!id) {
    return NextResponse.json(
      { success: false, message: "Please provide a certificate ID." },
      { status: 400 }
    );
  }

  const certificate = certificates.find(
    (item) => item.id.toLowerCase() === id.trim().toLowerCase()
  );

  if (!certificate) {
    return NextResponse.json(
      { success: false, message: "Invalid certificate ID. No record found." },
      { status: 404 }
    );
  }

  return NextResponse.json({
    success: true,
    message: "Certificate verified successfully!",
    certificate
  });
}

