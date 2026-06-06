import mongoose from "mongoose";

const medicineSchema = new mongoose.Schema({
  brandName: {
    type: String,
    required: true,
  },
  genericName: {
    type: String,
    required: true,
  },
  salt: {
    type: String,
    required: true,
  },
  manufacturer: {
    type: String,
  },
  price: {
    type: Number,
  },
  image: {
   type: String,
  },
});

const medicineModel = mongoose.models.medicine || mongoose.model("medicine", medicineSchema);

export default medicineModel;