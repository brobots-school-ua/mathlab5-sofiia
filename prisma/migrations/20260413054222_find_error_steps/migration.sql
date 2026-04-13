/*
  Warnings:

  - You are about to drop the column `errorStep` on the `FindError` table. All the data in the column will be lost.
  - You are about to drop the column `solution` on the `FindError` table. All the data in the column will be lost.
  - Added the required column `problem` to the `FindError` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "FindError" DROP COLUMN "errorStep",
DROP COLUMN "solution",
ADD COLUMN     "problem" TEXT NOT NULL;

-- CreateTable
CREATE TABLE "FindErrorStep" (
    "id" SERIAL NOT NULL,
    "findErrorId" INTEGER NOT NULL,
    "order" INTEGER NOT NULL,
    "text" TEXT NOT NULL,
    "isError" BOOLEAN NOT NULL DEFAULT false,

    CONSTRAINT "FindErrorStep_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "FindErrorResult" (
    "id" SERIAL NOT NULL,
    "userId" TEXT NOT NULL,
    "findErrorId" INTEGER NOT NULL,
    "solved" BOOLEAN NOT NULL,
    "attempts" INTEGER NOT NULL DEFAULT 1,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "FindErrorResult_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "FindErrorResult_userId_findErrorId_key" ON "FindErrorResult"("userId", "findErrorId");

-- AddForeignKey
ALTER TABLE "FindErrorStep" ADD CONSTRAINT "FindErrorStep_findErrorId_fkey" FOREIGN KEY ("findErrorId") REFERENCES "FindError"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "FindErrorResult" ADD CONSTRAINT "FindErrorResult_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "FindErrorResult" ADD CONSTRAINT "FindErrorResult_findErrorId_fkey" FOREIGN KEY ("findErrorId") REFERENCES "FindError"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
