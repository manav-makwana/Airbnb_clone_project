import dotenv from "dotenv";
dotenv.config();
import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import errorHandler from "./Middleware/errorHandler.js";
import listingRouter from "./routes/listing.js";
import reviewRouter from "./routes/comment.js";
import userRouter from "./routes/user.js";
import session from "express-session";
import MongoStore from "connect-mongo";
import cookieParser from "cookie-parser";

const app = express();
app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const dburl = process.env.ATLASDB_URL;

const store = MongoStore.create({
  mongoUrl: dburl,
  crypto: {
    secret: process.env.MONGO_SECRET,
  },
  touchAfter: 24 * 3600,
});

store.on("error", () => {
  console.log("error on mongo session storage");
});
// session
const sessionOptions = {
  store,
  secret: process.env.MONGO_SECRET,
  resave: false,
  saveUninitialized: true,
  cookie: {
    expires: Date.now() + 7 * 24 * 60 * 60 * 1000,
    maxAge: 7 * 24 * 60 * 60 * 1000,
    httpOnly: true,
  },
};

app.use(session(sessionOptions));

main()
  .then(() => {
    console.log("connection sucessful");
  })
  .catch((err) => {
    console.log(err);
  });

async function main() {
  await mongoose.connect(dburl);
}

app.use(
  cors({
    origin: "https://myhoyelsroyal.netlify.app/",
    credentials: true,
  }),
);

app.listen(process.env.PORT, () => {
  console.log(`server is running on port ${process.env.PORT}`);
});

app.get("/", (req, res) => {
  res.send("working");
});

// all users routes
app.use("/auth", userRouter);

// all listings routes
app.use("/listings", listingRouter);

//all comment routes
app.use("/listings/:id/review", reviewRouter);

app.use(errorHandler);
