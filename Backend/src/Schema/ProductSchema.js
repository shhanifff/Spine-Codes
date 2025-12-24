import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },

    price: {
      type: Number,
      required: true,
      min: 0,
    },

    desc: {
      type: String,
      required: true,
    },

    color: {
      name: {
        type: String,
        required: true,
      },
      value: {
        type: String,
        required: true,
        match: /^#([0-9A-Fa-f]{6})$/,
      },
    },

    sizes: {
      type: [String],
      default: ["1-2 Years", "2-3 Years", "3-4 Years", "4-5 Years"],
    },

    images: [
      {
        type: String,
        required: true,
      },
    ],
  },
  {
    timestamps: true,
  }
);

const Product = mongoose.model("Product", productSchema);

export default Product;
