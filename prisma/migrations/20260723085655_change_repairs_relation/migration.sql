/*
  Warnings:

  - You are about to drop the `Technician` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "Repairs" DROP CONSTRAINT "Repairs_technician_id_fkey";

-- DropForeignKey
ALTER TABLE "Technician" DROP CONSTRAINT "Technician_user_id_fkey";

-- DropTable
DROP TABLE "Technician";

-- CreateTable
CREATE TABLE "Technicians" (
    "id" SERIAL NOT NULL,
    "user_id" INTEGER NOT NULL,
    "username" TEXT NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Technicians_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Technicians_user_id_key" ON "Technicians"("user_id");

-- AddForeignKey
ALTER TABLE "Technicians" ADD CONSTRAINT "Technicians_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "Users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Repairs" ADD CONSTRAINT "Repairs_technician_id_fkey" FOREIGN KEY ("technician_id") REFERENCES "Technicians"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
