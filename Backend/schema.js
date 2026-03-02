import joi from "joi";

const validlistingSchema = joi.object({
  title: joi.string().required(),
  description: joi.string().required(),
  image: joi.string().allow("", null),
  price: joi.number().min(0).required(),
  country: joi.string().required(),
  location: joi.string().required(),
});

const validcommentSchema = joi.object({
  comment: joi.string().required(),
  rating: joi.number().required().min(1).max(5),
});

export { validlistingSchema, validcommentSchema };
