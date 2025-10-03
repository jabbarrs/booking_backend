import User from "../models/User.js";
import bcrypt from "bcryptjs";
import { createError } from "../utils/error.js";
import jwt from "jsonwebtoken";

export const register = async (req, res, next) => {
  try {
    const email = req.body.email.toLowerCase();

    // Email unikal olsun
    const existingUser = await User.findOne({ email });
    if (existingUser) return next(createError(400, "Email already registered"));

    const salt = bcrypt.genSaltSync(10);
    const hash = bcrypt.hashSync(req.body.password, salt);

    const newUser = new User({
      ...req.body,
      email,
      password: hash,
    });

    await newUser.save();
    res.status(201).json({ message: "User has been created." });
  } catch (err) {
    next(err);
  }
};

export const login = async (req, res, next) => {
  try {
    const email = req.body.email.toLowerCase();
    const user = await User.findOne({ email });
    if (!user) return next(createError(404, "User not found"));

    const isPasswordCorrect = await bcrypt.compare(
      req.body.password,
      user.password
    );
    if (!isPasswordCorrect)
      return next(createError(400, "Wrong email or password"));

    // Remember me varsa cookie ömrünü uzat
    const remember = req.body.remember === true;
    const token = jwt.sign(
      { id: user._id, isAdmin: user.isAdmin },
      process.env.JWT_SECRET,
      { expiresIn: remember ? "30d" : "7d" }
    );

    const { password, ...otherDetails } = user._doc;

    res
      .cookie("access_token", token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict",
        maxAge: remember ? 30 * 24 * 60 * 60 * 1000 : 7 * 24 * 60 * 60 * 1000, // ms
      })
      .status(200)
      .json({
        message: "Login successful",
        user: { ...otherDetails },
        token,
      });
  } catch (err) {
    next(err);
  }
};
