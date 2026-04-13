/*
  Warnings:

  - You are about to drop the column `imageUrl` on the `DetectiveCase` table. All the data in the column will be lost.
  - You are about to drop the column `imageUrl` on the `DetectiveClue` table. All the data in the column will be lost.
  - Added the required column `finalAnswer` to the `DetectiveCase` table without a default value. This is not possible if the table is not empty.
  - Added the required column `finalQuestion` to the `DetectiveCase` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "DetectiveCase" DROP COLUMN "imageUrl",
ADD COLUMN     "emoji" TEXT NOT NULL DEFAULT '🔍',
ADD COLUMN     "finalAnswer" TEXT NOT NULL,
ADD COLUMN     "finalQuestion" TEXT NOT NULL,
ADD COLUMN     "suspects" TEXT[];

-- AlterTable
ALTER TABLE "DetectiveClue" DROP COLUMN "imageUrl",
ADD COLUMN     "hint" TEXT;

-- CreateTable
CREATE TABLE "DetectiveProgress" (
    "id" SERIAL NOT NULL,
    "userId" TEXT NOT NULL,
    "caseId" INTEGER NOT NULL,
    "solved" BOOLEAN NOT NULL DEFAULT false,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "DetectiveProgress_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "DetectiveUnlock" (
    "id" SERIAL NOT NULL,
    "userId" TEXT NOT NULL,
    "clueId" INTEGER NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "DetectiveUnlock_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "DetectiveProgress_userId_caseId_key" ON "DetectiveProgress"("userId", "caseId");

-- CreateIndex
CREATE UNIQUE INDEX "DetectiveUnlock_userId_clueId_key" ON "DetectiveUnlock"("userId", "clueId");

-- AddForeignKey
ALTER TABLE "DetectiveProgress" ADD CONSTRAINT "DetectiveProgress_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "DetectiveProgress" ADD CONSTRAINT "DetectiveProgress_caseId_fkey" FOREIGN KEY ("caseId") REFERENCES "DetectiveCase"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "DetectiveUnlock" ADD CONSTRAINT "DetectiveUnlock_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "DetectiveUnlock" ADD CONSTRAINT "DetectiveUnlock_clueId_fkey" FOREIGN KEY ("clueId") REFERENCES "DetectiveClue"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
