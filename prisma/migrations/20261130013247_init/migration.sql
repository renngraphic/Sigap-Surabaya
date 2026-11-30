-- CreateTable
CREATE TABLE "Report" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "trackingCode" TEXT NOT NULL,
    "category" TEXT NOT NULL,
    "categoryOther" TEXT,
    "plate" TEXT,
    "notes" TEXT,
    "lat" REAL NOT NULL,
    "lng" REAL NOT NULL,
    "photoKey" TEXT NOT NULL,
    "status" TEXT NOT NULL DEFAULT 'BARU',
    "duplicateOfId" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);

-- CreateIndex
CREATE UNIQUE INDEX "Report_trackingCode_key" ON "Report"("trackingCode");
