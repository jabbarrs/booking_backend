import mongoose from "mongoose";
import Hotel from "../models/Hotel.js";
import Room from "../models/Room.js";
import dotenv from "dotenv";
dotenv.config();

const MONGO_URI = process.env.MONGO;

await mongoose.connect(MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

try {
  const allRooms = await Room.find({}, "_id");

  const hotels = await Hotel.find();

  for (const hotel of hotels) {
    const assignedRooms = allRooms
      .sort(() => 0.5 - Math.random())
      .slice(0, 2)
      .map((r) => r._id);

    hotel.rooms = assignedRooms;
    await hotel.save();
  }

  console.log("✅ Bütün hotellərə təsadüfi otaqlar əlavə olundu");
} catch (err) {
  console.error("❌ Xəta:", err);
} finally {
  await mongoose.disconnect();
}
