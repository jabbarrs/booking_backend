import mongoose from "mongoose";
const RoomSchema = new mongoose.Schema(
  {
    title: {
      // Single, Double, Suite, Deluxe
      type: String,
      required: true,
    },
    price: {
      type: Number,
      required: true,
    },
    amenities: { type: [String] }, // AC, Balcony, TV, MiniBar...
    maxPeople: {
      type: Number,
      required: true,
    },
    desc: {
      type: String,
      required: true,
    },
    roomNumbers: {
      type: [{ number: Number, unavailableDates: [Date] }],
      default: [],
    },
  },
  { timestamps: true }
);

RoomSchema.set("toJSON", {
  transform: (doc, ret) => {
    ret.id = ret._id;
    delete ret._id;
    delete ret.__v;
    return ret;
  },
});

export default mongoose.model("Room", RoomSchema);
