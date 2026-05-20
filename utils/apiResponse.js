export const successResponse = (res, data, message = "Success") => {
  return res.status(200).json({
    success: true,
    message,
    data,
  });
};

export const createdResponse = (res, data) => {
  return res.status(201).json({
    success: true,
    message: "Created successfully",
    data,
  });
};