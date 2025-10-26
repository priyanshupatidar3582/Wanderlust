const express = require("express");
const router = express.Router({ mergeParams: true }); // Merge params from parent router
const wrapAcync = require("../utils/wrapAsync.js");
const Review = require("../models/review.js");
const Listing = require("../models/listing.js");
const {validateReview,isLoggedIn,isReviewAuthor} = require("../middleware.js")

const reviewController = require("../controllers/review.js");


// Route to create a new review
router.post("/",isLoggedIn,validateReview, wrapAcync(reviewController.createReview));

// Route to delete a review
router.delete("/:reviewId",isLoggedIn,isReviewAuthor,wrapAcync(reviewController.destoryReview));

module.exports = router;