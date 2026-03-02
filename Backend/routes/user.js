import express from "express";
const router = express.Router();
import wrapAsync from "../Util/wrapAsync.js";
import errorHandler from "../Middleware/errorHandler.js";
import cookieParser from "cookie-parser";
import { login, logout, refresh, signup } from "../controllers/user.js";

router.use(express.json());
router.use(cookieParser());

// signup route
router.post("/signup", wrapAsync(signup));

// login route
router.post("/login", wrapAsync(login));

// logout route
router.post("/logout", wrapAsync(logout));

// refersh accesstoken route
router.post("/refresh", wrapAsync(refresh));

//auth

router.use(errorHandler);
export default router;
