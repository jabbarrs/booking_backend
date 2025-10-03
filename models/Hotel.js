import mongoose from "mongoose";
const HotelSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  type: {
    type: String, // hotel, apartment, resort, villa, cabin (ancaq bunlar olsun!)
    required: true,
  },
  country: {
    type: String,
    required: true,
  },
  city: {
    type: String,
    required: true,
  },
  address: {
    type: String,
    required: true,
  },
  location: {
    //location (MongoDB geospatial sorğular üçün)
    type: { type: String, enum: ["Point"], default: "Point" },
    coordinates: {
      type: [Number], // [longitude, latitude]
      required: true,
    },
  },
  mapLink: { type: String },
  distance: {
    type: String,
    required: true,
  },
  photos: {
    type: [String], // burani bos saxla!!
  },
  thumbnail: { type: String }, // burani bos saxla!!
  title: {
    type: String,
    required: true,
  },
  desc: {
    type: String,
    required: true,
  },
  rating: {
    type: Number,
    min: 0,
    max: 10,
  },
  amenities: { type: [String] }, // wifi, parking, spa 
  rooms: {
    type: [String],
  },
  cheapestPrice: {
    type: Number,
    required: true,
  },
  currency: { type: String, default: "USD" },
  taxIncluded: { type: Boolean, default: true },
  discount: { type: Number, default: 0 },
  paymentMethods: { type: [String] }, // American Exspress, PayPal, Visa, MasterCard, Maestro, Cash
  featured: {
    type: Boolean,
    default: false,
  },
  reviews: [
    {
      userId: { type: String },
      rating: { type: Number, min: 0, max: 5 },
      comment: { type: String },
      date: { type: Date, default: Date.now },
    },
  ],
  totalReviews: { type: Number, default: 0 },
  uniqueData: {
    type: Boolean,
    default: false,
  },
  checkIn: { type: String, required: true }, 
  checkOut: { type: String, required: true },
});

HotelSchema.index({ location: "2dsphere" }); //Geospatial queries üçün index

HotelSchema.set("toJSON", {
  transform: (doc, ret) => {
    ret.id = ret._id;
    delete ret._id;
    delete ret.__v;
    return ret;
  },
});

export default mongoose.model("Hotel", HotelSchema);
