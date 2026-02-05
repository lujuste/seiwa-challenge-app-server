/*
  Warnings:

  - The primary key for the `hospital_doctors` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - A unique constraint covering the columns `[user_id,hospital_id]` on the table `hospital_doctors` will be added. If there are existing duplicate values, this will fail.
  - The required column `id` was added to the `hospital_doctors` table with a prisma-level default value. This is not possible if the table is not empty. Please add this column as optional, then populate it before making it required.
  - Added the required column `hospital_doctor_id` to the `transactions` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "hospital_doctors" DROP CONSTRAINT "hospital_doctors_pkey",
ADD COLUMN     "id" TEXT NOT NULL,
ADD CONSTRAINT "hospital_doctors_pkey" PRIMARY KEY ("id");

-- AlterTable
ALTER TABLE "transactions" ADD COLUMN     "hospital_doctor_id" TEXT NOT NULL;

-- CreateTable
CREATE TABLE "procedures" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "price" DECIMAL(10,2) NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "hospital_doctor_id" TEXT NOT NULL,

    CONSTRAINT "procedures_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "hospital_doctors_user_id_hospital_id_key" ON "hospital_doctors"("user_id", "hospital_id");

-- AddForeignKey
ALTER TABLE "procedures" ADD CONSTRAINT "procedures_hospital_doctor_id_fkey" FOREIGN KEY ("hospital_doctor_id") REFERENCES "hospital_doctors"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "transactions" ADD CONSTRAINT "transactions_hospital_doctor_id_fkey" FOREIGN KEY ("hospital_doctor_id") REFERENCES "hospital_doctors"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
