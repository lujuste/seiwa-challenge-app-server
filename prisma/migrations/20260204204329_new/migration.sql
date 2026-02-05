/*
  Warnings:

  - The primary key for the `hospital_doctors` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - You are about to drop the column `id` on the `hospital_doctors` table. All the data in the column will be lost.

*/
-- DropForeignKey
ALTER TABLE "procedures" DROP CONSTRAINT "procedures_hospital_doctor_id_fkey";

-- DropForeignKey
ALTER TABLE "transactions" DROP CONSTRAINT "transactions_hospital_doctor_id_fkey";

-- AlterTable
ALTER TABLE "hospital_doctors" DROP CONSTRAINT "hospital_doctors_pkey",
DROP COLUMN "id";
