/*
  Warnings:

  - Changed the type of `gender` on the `Assessment` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.
  - Changed the type of `smoking` on the `Assessment` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.
  - Changed the type of `alcohol` on the `Assessment` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.

*/
-- AlterTable
ALTER TABLE "Assessment" DROP COLUMN "gender",
ADD COLUMN     "gender" INTEGER NOT NULL,
DROP COLUMN "smoking",
ADD COLUMN     "smoking" INTEGER NOT NULL,
DROP COLUMN "alcohol",
ADD COLUMN     "alcohol" INTEGER NOT NULL;
