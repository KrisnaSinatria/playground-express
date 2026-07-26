/*
  Warnings:

  - You are about to drop the column `user_id` on the `admins` table. All the data in the column will be lost.
  - The primary key for the `technicians` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - You are about to drop the column `user_id` on the `technicians` table. All the data in the column will be lost.
  - You are about to drop the `users` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "admins" DROP CONSTRAINT "admins_user_id_fkey";

-- DropForeignKey
ALTER TABLE "repairs" DROP CONSTRAINT "repairs_technician_id_fkey";

-- DropForeignKey
ALTER TABLE "technicians" DROP CONSTRAINT "technicians_user_id_fkey";

-- DropIndex
DROP INDEX "admins_user_id_key";

-- DropIndex
DROP INDEX "technicians_user_id_key";

-- AlterTable
ALTER TABLE "admins" DROP COLUMN "user_id";

-- AlterTable
ALTER TABLE "repairs" ALTER COLUMN "technician_id" SET DATA TYPE TEXT;

-- AlterTable
ALTER TABLE "technicians" DROP CONSTRAINT "technicians_pkey",
DROP COLUMN "user_id",
ADD COLUMN     "role" TEXT NOT NULL DEFAULT 'technician',
ALTER COLUMN "id" DROP DEFAULT,
ALTER COLUMN "id" SET DATA TYPE TEXT,
ADD CONSTRAINT "technicians_pkey" PRIMARY KEY ("id");
DROP SEQUENCE "technicians_id_seq";

-- DropTable
DROP TABLE "users";

-- AddForeignKey
ALTER TABLE "repairs" ADD CONSTRAINT "repairs_technician_id_fkey" FOREIGN KEY ("technician_id") REFERENCES "technicians"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
