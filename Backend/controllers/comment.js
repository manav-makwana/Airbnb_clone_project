import Listing from "../Models/listing.js";
import Review from "../Models/review.js";

export const createcomment = async (req, res) => {
  const listing = await Listing.findById(req.params.id);
  const { comment, rating } = req.body;
  const newreview = new Review({
    comment,
    rating,
  });
  newreview.author = req.user.id;
  console.log(newreview);

  listing.reviews.push(newreview);
  await newreview.save();
  await listing.save();
  res.status(201).json({ message: "new comment created", newreview });
};

export const deletecomment = async (req, res) => {
  const { id, reviewid } = req.params;
  await Listing.findByIdAndUpdate(id, { $pull: { reviews: reviewid } });
  await Review.findByIdAndDelete(reviewid);
  res.status(201).json({ message: "commnet deleted" });
};
