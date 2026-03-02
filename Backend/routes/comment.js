import express from "express";
const router = express.Router({ mergeParams: true });
import wrapAsync from "../Util/wrapAsync.js";
import errorHandler from "../Middleware/errorHandler.js";
import verifyToken from "../Middleware/verifyAccessToken.js";
import { validateComment } from "../Middleware/verifyschema.js";
import { createcomment, deletecomment } from "../controllers/comment.js";

// comment create route
router.post("/", verifyToken, validateComment, wrapAsync(createcomment));

// comment delete route
router.delete("/:reviewid", verifyToken, wrapAsync(deletecomment));

router.use(errorHandler);
export default router;
