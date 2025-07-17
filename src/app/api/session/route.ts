import { NextResponse } from "next/server";

export async function GET(request: Request) {
  const cookieHeader = request.headers.get("cookie") || "";
  const hasToken = cookieHeader
    .split(";")
    .some((cookie) => cookie.trim().startsWith("token="));
  return NextResponse.json({ loggedIn: hasToken });
}
