import mongoose from "mongoose";

export const connectDB = async () => {
  await mongoose
    .connect(
      "mongodb+srv://harithpradeepan:CFaygD65IV5OvGRw@cluster0.tbjolhj.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0"
    )
    .then(() => console.log("db connected"));
};
