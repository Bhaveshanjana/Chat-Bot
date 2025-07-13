"use server";
import { NextRequest, NextResponse } from "next/server";
import axios from "axios";

export async function POST(req: NextRequest) {
  const body = await req.json();
  try {
    const response = await axios.post(
      `${process.env.DEEPSEEK_URL}`,
      {
        model: "deepseek/deepseek-r1-0528:free",
        messages: body.messages,
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.DEEPSEEK_API_KEY}`,
          "Content-Type": "application/json",
        },
      }
    );

    return NextResponse.json(response.data);
  } catch (error: any) {
    console.error("Proxy error:", error.response?.data || error.message);
    return NextResponse.json({ error }, { status: 500 });
  }
}
