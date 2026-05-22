/*
  Warnings:

  - A unique constraint covering the columns `[code]` on the table `Geography` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[name,type,parentId]` on the table `Geography` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateIndex
CREATE UNIQUE INDEX "Geography_code_key" ON "Geography"("code");

-- CreateIndex
CREATE INDEX "Geography_parentId_idx" ON "Geography"("parentId");

-- CreateIndex
CREATE UNIQUE INDEX "Geography_name_type_parentId_key" ON "Geography"("name", "type", "parentId");
