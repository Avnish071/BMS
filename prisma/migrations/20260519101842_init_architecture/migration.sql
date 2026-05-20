/*
  Warnings:

  - A unique constraint covering the columns `[aadhaarNumber]` on the table `User` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `age` to the `User` table without a default value. This is not possible if the table is not empty.
  - Added the required column `gender` to the `User` table without a default value. This is not possible if the table is not empty.

*/
-- CreateEnum
CREATE TYPE "Gender" AS ENUM ('MALE', 'FEMALE', 'OTHER');

-- CreateEnum
CREATE TYPE "EducationLevel" AS ENUM ('PRIMARY', 'MIDDLE', 'HIGH_SCHOOL', 'INTERMEDIATE', 'GRADUATE', 'POST_GRADUATE', 'OTHER');

-- AlterTable
ALTER TABLE "User" ADD COLUMN     "aadhaarDocument" TEXT,
ADD COLUMN     "aadhaarNumber" TEXT,
ADD COLUMN     "age" INTEGER NOT NULL,
ADD COLUMN     "alternateMobile" TEXT,
ADD COLUMN     "dob" TIMESTAMP(3),
ADD COLUMN     "educationLevel" "EducationLevel",
ADD COLUMN     "gender" "Gender" NOT NULL,
ADD COLUMN     "photo" TEXT,
ADD COLUMN     "whatsappAlternate" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "whatsappPrimary" BOOLEAN NOT NULL DEFAULT false;

-- CreateTable
CREATE TABLE "UserAddress" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "addressLine1" TEXT,
    "addressLine2" TEXT,
    "wardNumber" TEXT,
    "pincode" TEXT,
    "state" TEXT,
    "district" TEXT,
    "postOffice" TEXT,
    "policeStation" TEXT,
    "subDistrict" TEXT,
    "villageTown" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "UserAddress_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "UserAddress_userId_key" ON "UserAddress"("userId");

-- CreateIndex
CREATE UNIQUE INDEX "User_aadhaarNumber_key" ON "User"("aadhaarNumber");

-- AddForeignKey
ALTER TABLE "UserAddress" ADD CONSTRAINT "UserAddress_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
