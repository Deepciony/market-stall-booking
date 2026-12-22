import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export const dynamic = "force-dynamic";

export async function GET() {
  const slots = await prisma.marketStall.findMany({ orderBy: { id: "asc" } });
  return NextResponse.json(slots);
}
