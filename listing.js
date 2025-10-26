const express = require("express");
const router = express.Router();
const wrapAcync = require("../utils/wrapAsync.js");
const Listing = require("../models/listing.js");
const {isLoggedIn,isOwner,validateListing} = require("../middleware.js");
const listingController = require("../controllers/listing.js");
const multer  = require('multer');
const {storage} = require("../cloudconfig.js");
const upload = multer({ storage })

router.
route("/")
.get(wrapAcync(listingController.index))
.post(isLoggedIn,upload.single("listing[image]"),validateListing, wrapAcync(listingController.createListing))

router.get("/new",isLoggedIn, listingController.renderNewForm);

router.route("/:id")
.get( wrapAcync(listingController.showListings))
.put(isLoggedIn,isOwner,upload.single("listing[image]"), validateListing, wrapAcync(listingController.updateListing))
.delete(isLoggedIn,isOwner,wrapAcync(listingController.destroyListing))



router.get("/:id/edit",isLoggedIn,isOwner, wrapAcync(listingController.renderEdit));


module.exports = router;