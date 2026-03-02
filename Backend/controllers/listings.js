import Listing from "../Models/listing.js";

export const index = async (req, res) => {
  const { search } = req.query;
  if (search) {
    const searchedlisting = await Listing.find({
      title: {
        $regex: "^" + `${search}`,
        $options: "i",
      },
    }).populate("owner");
    res.send(searchedlisting);
  } else {
    const listing = await Listing.find().populate("owner");
    res.send(listing);
  }
};

export const showListing = async (req, res) => {
  const { id } = req.params;
  const listing = await Listing.findById(id)
    .populate({ path: "reviews", populate: { path: "author" } })
    .populate("owner");
  res.send(listing);
};

export const deleteListing = async (req, res) => {
  const { id } = req.params;
  await Listing.findByIdAndDelete(id);
  res.status(201).json({ message: "Listing deleted successfully" });
};

export const newListingForm = async (req, res) => {
  if (!req.file) {
    return res.status(400).json({ message: "Image is required" });
  }
  const url = req.file.path;
  const filename = req.file.filename;

  const { title, description, price, location, country } = req.body;

  const newlisting = await Listing.create({
    title,
    description,
    image: { url, filename },
    price,
    location,
    country,
    owner: req.user.id,
  });
  res.status(201).json({ message: "Listing created successfully", newlisting });
};

export const giveEditValue = async (req, res) => {
  const { id } = req.params;
  const listing = await Listing.findById(id);
  res.send(listing);
};

export const editListingForm = async (req, res) => {
  if (!req.file) {
    return res.status(400).json({ message: "Image is required" });
  }
  const url = req.file.path;
  const filename = req.file.filename;

  const { id } = req.params;
  const { title, description, price, location, country } = req.body;

  let editlisting = await Listing.findByIdAndUpdate(
    id,
    { title, description, image: { url, filename }, price, location, country },
    { returnDocument: "after", runValidators: true },
  );

  if (!editlisting) {
    return res.status(404).json({ error: "Listing not found" });
  }
  res
    .status(201)
    .json({ message: "Listing updated successfully", editlisting });
};
