import express from "express";
const router = express.Router();
import wrapAsync from "../Util/wrapAsync.js";
import errorHandler from "../Middleware/errorHandler.js";
import verifyToken from "../Middleware/verifyAccessToken.js";
import { validateListing } from "../Middleware/verifyschema.js";
import {
  deleteListing,
  editListingForm,
  giveEditValue,
  index,
  newListingForm,
  showListing,
} from "../controllers/listings.js";
import { upload } from "../cloudConfig.js";

// All listings
router.get("/", wrapAsync(index));

// show route
router.get("/show/:id", wrapAsync(showListing));

// delete route
router.delete("/delete/:id", verifyToken, wrapAsync(deleteListing));

// add new listing route
router.post(
  "/addnew",
  verifyToken,
  validateListing,
  upload.single("image"),
  wrapAsync(newListingForm),
);

// edit listing routes
router.get("/edit/:id", verifyToken, wrapAsync(giveEditValue));

router.put(
  "/edit/:id",
  verifyToken,
  validateListing,
  upload.single("image"),
  wrapAsync(editListingForm),
);

router.use(errorHandler);
export default router;
