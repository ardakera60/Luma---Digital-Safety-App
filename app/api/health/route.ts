import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    service: "LUMA Personal Digital Privacy Intelligence",
    status: "ok",
    privacyDesign: "no-credential-collection",
  });
}
