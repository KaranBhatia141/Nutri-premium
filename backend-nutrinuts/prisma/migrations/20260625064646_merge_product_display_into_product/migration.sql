/*
  Warnings:

  - You are about to drop the `ProductDisplay` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "ProductDisplay" DROP CONSTRAINT "ProductDisplay_productId_fkey";

-- AlterTable
ALTER TABLE "Product" ADD COLUMN     "benefits" TEXT[],
ADD COLUMN     "isNew" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "isSale" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "originalPrice" DOUBLE PRECISION;

-- DropTable
DROP TABLE "ProductDisplay";
