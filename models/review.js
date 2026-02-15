const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const reviewSchema = new Schema({
  comment: {
    type: String,
    trim: true,
    maxlength: 500
  },
  rating: {
    type: Number,
    min: 1,
    max: 5
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

// ✅ Helpful for sorting latest reviews fast
reviewSchema.index({ createdAt: -1 });

module.exports = mongoose.model("Review", reviewSchema);

    