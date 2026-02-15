const express = require("express");
const router = express.Router({ mergeParams: true });

const { reviewSchema } = require("../schemas.js");
const ExpressError = require("../utils/ExpressError.js");
const reviews = require("../controllers/reviews");
const { isLoggedIn, isReviewAuthor } = require("../middleware.js");

// validate review middleware
const validateReview = (req, res, next) => {
  const { error } = reviewSchema.validate(req.body);
  if (error) {
    const errMsg = error.details.map(el => el.message).join(", ");
    throw new ExpressError(errMsg, 400);
  }
  next();
};

// create review
router.post("/", isLoggedIn, validateReview, reviews.createReview);

// delete review (only author can delete)
router.delete("/:reviewId", isLoggedIn, reviews.destroyReview);

module.exports = router;
