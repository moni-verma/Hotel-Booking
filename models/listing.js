const mongoose = require("mongoose");
const review = require("./review.js");
const Schema = mongoose.Schema;

const listingSchema = new Schema({
  title: {
    type: String,
    trim: true
  },
  description: {
    type: String,
    trim: true
  },
  image: {
    filename: {
      type: String,
      default: "listingimage"
    },
    url: {
      type: String,
      default:
        "https://images.unsplash.com/photo-1552733407-5d5c46c3bb3b?auto=format&fit=crop&w=800&q=60"
    }
  },
  price: {
    type: Number,
    min: 0
  },
  location: {
    type: String,
    trim: true
  },
  country: {      
    type: String,
    trim: true
  },
  reviews: [
    {
      type: Schema.Types.ObjectId,
      ref: "Review"
    }
  ],
  owner:{
    type: Schema.Types.ObjectId,
    ref: "User"
  },
}, { timestamps: true });   // ✅ professional feature

// ✅ Delete all reviews when listing is deleted
listingSchema.post("findOneAndDelete", async (listing) => {
  if (listing) {
    await review.deleteMany({
      _id: {
        $in: listing.reviews
      }
    });
  }
});

// ✅ Small performance improvement for search
listingSchema.index({ location: 1, country: 1 });

module.exports = mongoose.model("Listing", listingSchema);

