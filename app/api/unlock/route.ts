import { NextRequest, NextResponse } from "next/server";
import {
  COOKIE_NAME,
  createSession,
  verifyPassword,
} from "@/lib/auth";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    if (
      typeof body.password !== "string" ||
      body.password.length > 128
    ) {
      return NextResponse.json(
        { error: "Invalid password." },
        { status: 400 }
      );
    }

    if (!verifyPassword(body.password)) {
      return NextResponse.json(
        { error: "That isn't our secret password. Try again ❤️" },
        { status: 401 }
      );
    }

    const response = NextResponse.json({
      success: true,
    });

    response.cookies.set(COOKIE_NAME, createSession(), {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 7 * 24 * 60 * 60,
    });

    return response;
  } catch {
    return NextResponse.json(
      { error: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}