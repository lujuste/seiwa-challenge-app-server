/*
  Warnings:

  - You are about to drop the column `content` on the `hospitals` table. All the data in the column will be lost.
  - You are about to drop the column `slug` on the `hospitals` table. All the data in the column will be lost.
  - Added the required column `channel` to the `hospitals` table without a default value. This is not possible if the table is not empty.
  - Made the column `location` on table `hospitals` required. This step will fail if there are existing NULL values in that column.

*/
-- DropIndex
DROP INDEX "hospitals_slug_key";

-- AlterTable
ALTER TABLE "hospitals" DROP COLUMN "content",
DROP COLUMN "slug",
ADD COLUMN     "channel" TEXT NOT NULL,
ALTER COLUMN "location" SET NOT NULL;
