import rateLimit from "express-rate-limit";

export const userSearchLimiter = rateLimit({
  windowMs: 60 * 1000, 
  max: 30, 
  message: "Too many requests, try again later"
});