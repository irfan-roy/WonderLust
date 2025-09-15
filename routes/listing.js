const express = require("express");
const router = express.Router();
const wrapAsync = require("../utils/wrapAsync");
const { isLoggedIn, isOwner, validateListing } = require("../middleware.js");
const ListingController = require("../controllers/listing.js");

const multer = require("multer");

const { storage } = require("../cloudConfig.js");
const upload = multer({ storage });

// const upload = multer({ dest: "uploads/" });

// combine routes index , create
router
  .route("/")
  .get(wrapAsync(ListingController.index))
  .post(
    isLoggedIn,
    upload.single("listing[image]"),
    validateListing,
    wrapAsync(ListingController.createListing)
  );

//Index Route
// router.get("/", wrapAsync(ListingController.index));

// New Route
router.get("/new", isLoggedIn, ListingController.renderNewForm);

// combine{show, update, delete }
router
  .route("/:id")
  .get(wrapAsync(ListingController.showListing))
  .put(
    isLoggedIn,
    isOwner,
    upload.single("listing[image]"),
    validateListing,
    wrapAsync(ListingController.updateListing)
  )
  .delete(isLoggedIn, isOwner, wrapAsync(ListingController.destroyListing));

//Show Route
// router.get("/:id", wrapAsync(ListingController.showListing));

//Create Route
// router.post(
//   "/",
//   isLoggedIn,
//   validateListing,
//   wrapAsync(ListingController.createListing)
// );

//Edit Route
router.get(
  "/:id/edit",
  isOwner,
  isLoggedIn,
  wrapAsync(ListingController.renderEditForm)
);

//Update Route
// router.put(
//   "/:id",
//   isLoggedIn,
//   isOwner,
//   validateListing,
//   wrapAsync(ListingController.updateListing)
// );

// //Delete Route
// router.delete(
//   "/:id",
//   isLoggedIn,
//   isOwner,
//   wrapAsync(ListingController.destroyListing)
// );

module.exports = router;
