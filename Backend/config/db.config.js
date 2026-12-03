import mongoose from "mongoose";

const DBConnect = async (req, res) => {
  try {
    await mongoose.connect(process.env.MONGO_URL);
    console.log("Mongodb Is connected");
  } catch (error) {
    console.log(error);
  }
};

export default DBConnect;
