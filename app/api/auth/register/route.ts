import { NextResponse } from "next/server";
import { Prisma } from "@prisma/client";
import prisma from "@/lib/prisma";
import bcrypt from "bcryptjs";

const isText = (value: unknown): value is string => typeof value === "string" && value.trim() !== "";

export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  const { name, email, password } = body ?? {};

  if (!isText(name) || !isText(email) || !isText(password)) {
    return NextResponse.json({ error: "Missing data" }, { status: 400 });
  }
  if (password.length < 8) {
    return NextResponse.json({ error: "Password must be at least 8 characters" }, { status: 400 });
  }

  try {
    // role is never read from the request, so nobody can sign up as an admin
    const user = await prisma.user.create({
      data: { name, email, password: await bcrypt.hash(password, 10) },
    });
    return NextResponse.json({ id: user.id, email: user.email }, { status: 201 });
  } catch (err) {
    if (err instanceof Prisma.PrismaClientKnownRequestError && err.code === "P2002") {
      return NextResponse.json({ error: "Email already registered" }, { status: 409 });
    }
    throw err;
  }
}
