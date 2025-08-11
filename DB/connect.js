import mongoose from "mongoose";
import dotenv from "dotenv";
dotenv.config();

export let connectDb = async () => {
  try {
    await mongoose.connect(process.env.URI);
    console.log("Connected to Db ! ");
  } catch (err) {
    console.error("Erreur de connection", err);
  }
};


