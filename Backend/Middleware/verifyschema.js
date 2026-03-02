import { validlistingSchema } from "../schema.js";
import { validcommentSchema } from "../schema.js";


const validateListing = (req, res, next) => {
  let { error } = validlistingSchema.validate(req.body);
  if (error) {
    console.log(error);
  }

  if (error) {
    throw error;
  } else {
    next();
  }
};

const validateComment = (req, res, next) => {
  let { error } = validcommentSchema.validate(req.body);
  if (error) {
    console.log(error);
  }
  if (error) {
    throw error;
  } else {
    next();
  }
};


export { validateListing,validateComment };
