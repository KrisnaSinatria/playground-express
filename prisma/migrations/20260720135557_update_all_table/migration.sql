/*
  Warnings:

  - You are about to drop the column `createdAt` on the `Technician` table. All the data in the column will be lost.
  - You are about to drop the column `userId` on the `Technician` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[user_id]` on the table `Technician` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `user_id` to the `Technician` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "Technician" DROP CONSTRAINT "Technician_userId_fkey";

-- DropIndex
DROP INDEX "Technician_userId_key";

-- AlterTable
ALTER TABLE "Technician" DROP COLUMN "createdAt",
DROP COLUMN "userId",
ADD COLUMN     "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
ADD COLUMN     "user_id" INTEGER NOT NULL;

-- CreateTable
CREATE TABLE "Repairs" (
    "id" SERIAL NOT NULL,
    "technician_id" INTEGER NOT NULL,
    "name_customer" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "price" INTEGER NOT NULL,
    "status" TEXT NOT NULL DEFAULT 'pending',
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Repairs_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Repairs_technician_id_key" ON "Repairs"("technician_id");

-- CreateIndex
CREATE UNIQUE INDEX "Technician_user_id_key" ON "Technician"("user_id");

-- AddForeignKey
ALTER TABLE "Technician" ADD CONSTRAINT "Technician_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "Users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Repairs" ADD CONSTRAINT "Repairs_technician_id_fkey" FOREIGN KEY ("technician_id") REFERENCES "Users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
