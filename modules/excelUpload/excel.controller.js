import asyncHandler from "express-async-handler";
import * as excelService from "./excel.service.js";
import { successResponse } from "../../utils/apiResponse.js";

export const uploadExcelUsers = asyncHandler(async (req, res) => {
  const result = await excelService.processExcelUsers({
    file: req.file,
    creator: req.user,
  });

  return successResponse(res, result, "Excel processed successfully");
});

export const downloadUserTemplate =
  asyncHandler(async (req, res) => {

    const buffer =
      await excelService.generateUserTemplate({
        user: req.user,
      });

    res.setHeader(
      "Content-Disposition",
      "attachment; filename=user_template.xlsx"
    );

    res.setHeader(
      "Content-Type",
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
    );

    return res.send(buffer);
  });