/*
  Warnings:

  - A unique constraint covering the columns `[channel]` on the table `hospitals` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateIndex
CREATE UNIQUE INDEX "hospitals_channel_key" ON "hospitals"("channel");
