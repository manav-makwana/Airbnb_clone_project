import mongoose from "mongoose";
import Listing from "../Models/listing.js";
import initdata from "./data.js";

const Mongo_URL = "mongodb://127.0.0.1:27017/MyHotels";
async function main() {
  await mongoose.connect(Mongo_URL);
}

main()
  .then((res) => {
    console.log("DB connection success ");
  })
  .catch((err) => {
    console.log(err);
  });


const init = async () => {
  await Listing.deleteMany({});
  let newdata = initdata.map((obj) => ({
    ...obj,
    owner: "699de93a5a88ea1583caae77",
  }));
  await Listing.insertMany(newdata);
};

init();
