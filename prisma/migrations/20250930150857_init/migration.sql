/*
  Warnings:

  - You are about to drop the column `createdAt` on the `Reservation` table. All the data in the column will be lost.
  - You are about to drop the column `endAt` on the `Reservation` table. All the data in the column will be lost.
  - You are about to drop the column `slotId` on the `Reservation` table. All the data in the column will be lost.
  - You are about to drop the column `startAt` on the `Reservation` table. All the data in the column will be lost.
  - You are about to drop the `MarketSlot` table. If the table is not empty, all the data it contains will be lost.
  - A unique constraint covering the columns `[stallId]` on the table `Reservation` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `stallId` to the `Reservation` table without a default value. This is not possible if the table is not empty.
  - Made the column `email` on table `User` required. This step will fail if there are existing NULL values in that column.
  - Made the column `password` on table `User` required. This step will fail if there are existing NULL values in that column.
  - Made the column `role` on table `User` required. This step will fail if there are existing NULL values in that column.

*/
-- DropForeignKey
ALTER TABLE "public"."MarketSlot" DROP CONSTRAINT "MarketSlot_userId_fkey";

-- DropForeignKey
ALTER TABLE "public"."Reservation" DROP CONSTRAINT "Reservation_slotId_fkey";

-- AlterTable
ALTER TABLE "public"."Reservation" DROP COLUMN "createdAt",
DROP COLUMN "endAt",
DROP COLUMN "slotId",
DROP COLUMN "startAt",
ADD COLUMN     "stallId" INTEGER NOT NULL;

-- AlterTable
ALTER TABLE "public"."User" ADD COLUMN     "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
ALTER COLUMN "email" SET NOT NULL,
ALTER COLUMN "password" SET NOT NULL,
ALTER COLUMN "role" SET NOT NULL,
ALTER COLUMN "role" SET DEFAULT 'merchant';

-- DropTable
DROP TABLE "public"."MarketSlot";

-- CreateTable
CREATE TABLE "public"."MarketStall" (
    "id" SERIAL NOT NULL,
    "stallNumber" TEXT NOT NULL,
    "location" TEXT NOT NULL,
    "isReserved" BOOLEAN NOT NULL DEFAULT false,

    CONSTRAINT "MarketStall_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "MarketStall_stallNumber_key" ON "public"."MarketStall"("stallNumber");

-- CreateIndex
CREATE UNIQUE INDEX "Reservation_stallId_key" ON "public"."Reservation"("stallId");

-- AddForeignKey
ALTER TABLE "public"."Reservation" ADD CONSTRAINT "Reservation_stallId_fkey" FOREIGN KEY ("stallId") REFERENCES "public"."MarketStall"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
