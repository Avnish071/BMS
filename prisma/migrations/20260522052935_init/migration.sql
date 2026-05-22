-- CreateEnum
CREATE TYPE "Role" AS ENUM ('SUPER_ADMIN');

-- CreateEnum
CREATE TYPE "UserRole" AS ENUM ('LOK_SABHA_USER', 'VIDHAN_SABHA_USER', 'BLOCK_USER', 'PANCHAYAT_USER', 'BOOTH_USER');

-- CreateEnum
CREATE TYPE "GeographyType" AS ENUM ('LOK_SABHA', 'VIDHAN_SABHA', 'BLOCK', 'PANCHAYAT', 'BOOTH');

-- CreateEnum
CREATE TYPE "Gender" AS ENUM ('MALE', 'FEMALE', 'OTHER');

-- CreateEnum
CREATE TYPE "EducationLevel" AS ENUM ('NO_PRIOR_EDUCATION', 'PRIMARY', 'MIDDLE', 'HIGH_SCHOOL', 'INTERMEDIATE', 'GRADUATE', 'POST_GRADUATE', 'OTHER');

-- CreateTable
CREATE TABLE "Geography" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "type" "GeographyType" NOT NULL,
    "parentId" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Geography_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Admin" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "mobile" TEXT NOT NULL,
    "role" "Role" NOT NULL DEFAULT 'SUPER_ADMIN',
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Admin_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "User" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "age" INTEGER NOT NULL,
    "gender" "Gender" NOT NULL,
    "dob" TIMESTAMP(3),
    "mobile" TEXT NOT NULL,
    "alternateMobile" TEXT,
    "whatsappPrimary" BOOLEAN NOT NULL DEFAULT false,
    "whatsappAlternate" BOOLEAN NOT NULL DEFAULT false,
    "aadhaarNumber" TEXT,
    "voterIdNumber" TEXT,
    "photo" TEXT,
    "aadhaarDocument" TEXT,
    "voterIdDocument" TEXT,
    "educationLevel" "EducationLevel",
    "role" "UserRole" NOT NULL,
    "geographyId" TEXT NOT NULL,
    "createdById" TEXT,
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "User_pkey" PRIMARY KEY ("id")
);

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
CREATE UNIQUE INDEX "Admin_mobile_key" ON "Admin"("mobile");

-- CreateIndex
CREATE UNIQUE INDEX "User_mobile_key" ON "User"("mobile");

-- CreateIndex
CREATE UNIQUE INDEX "User_aadhaarNumber_key" ON "User"("aadhaarNumber");

-- CreateIndex
CREATE UNIQUE INDEX "User_voterIdNumber_key" ON "User"("voterIdNumber");

-- CreateIndex
CREATE UNIQUE INDEX "UserAddress_userId_key" ON "UserAddress"("userId");

-- AddForeignKey
ALTER TABLE "Geography" ADD CONSTRAINT "Geography_parentId_fkey" FOREIGN KEY ("parentId") REFERENCES "Geography"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "User" ADD CONSTRAINT "User_geographyId_fkey" FOREIGN KEY ("geographyId") REFERENCES "Geography"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "User" ADD CONSTRAINT "User_createdById_fkey" FOREIGN KEY ("createdById") REFERENCES "User"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "UserAddress" ADD CONSTRAINT "UserAddress_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
