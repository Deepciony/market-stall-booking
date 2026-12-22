// app/api/reservations/route.ts
import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

export async function POST(req: Request) {
  const session = await getServerSession(authOptions);
  
  if (!session || !session.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await req.json();
  const { slotId } = body;
  
  if (!slotId) {
    return NextResponse.json({ error: "slotId required" }, { status: 400 });
  }

  try {
    const reservation = await prisma.$transaction(async (tx) => {
      const slot = await tx.marketStall.findUnique({ 
        where: { id: Number(slotId) } 
      });
      
      if (!slot) {
        throw new Error("Slot not found");
      }
      
      if (slot.isReserved) {
        throw new Error("Slot already reserved");
      }

      const userId = Number(session.user.id);
      
      const r = await tx.reservation.create({ 
        data: { 
          userId: userId, 
          stallId: slot.id 
        } 
      });

      await tx.marketStall.update({ 
        where: { id: slot.id }, 
        data: { isReserved: true } 
      });
      
      return r;
    });
    
    return NextResponse.json(reservation);
  } catch (err) {
    const errorMessage = err instanceof Error ? err.message : "Unknown error";
    return NextResponse.json({ error: errorMessage }, { status: 400 });
  }
}