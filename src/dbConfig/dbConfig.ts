import mongoose from "mongoose";
import environmentVariables from "../../env";

export async function connect() {
  try {
    await mongoose.connect(environmentVariables.MONGO_URL!);

    const connection = mongoose.connection;

    connection.on("connected", () => {
      console.log("✅MongoDB connected successfully.");
    });

    connection.on("error", (err) => {
      console.log(
        "MongoDB connection error. Please make sure MongoDB is running. ",
        err,
      );
      process.exit();
    });
  } catch (error) {
    console.error("❌Something went wrong connecting to MongoDB!");
    console.error(error);
    throw error;
  }
}
