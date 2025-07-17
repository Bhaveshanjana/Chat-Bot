import { cookies } from "next/headers";
import { NextResponse } from "next/server";

export async function POST() {
  const cookieStore = cookies();
  cookieStore.set("token", "", {
    httpOnly: true,
    expires: new Date(0), // expire the cookie
    path: "/", // clear it across the whole site
  });

  return NextResponse.json({ success: true });
}
