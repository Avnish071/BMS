export default (err, req, res, next) => {
  console.error("ERROR:", err);

  let statusCode = err.statusCode || 500;
  let message =
    err.message || "Internal Server Error";

 
  if (err.code === "P2002") {
    statusCode = 409;
    message = "Duplicate field value";
  }


  if (err.code === "P2025") {
    statusCode = 404;
    message = "Record not found";
  }


  if (err.name === "JsonWebTokenError") {
    statusCode = 401;
    message = "Invalid token";
  }

  if (err.name === "TokenExpiredError") {
    statusCode = 401;
    message = "Token expired";
  }


  return res.status(statusCode).json({
    success: false,
    message,

    ...(process.env.NODE_ENV ===
      "development" && {
      stack: err.stack,
    }),
  });
};