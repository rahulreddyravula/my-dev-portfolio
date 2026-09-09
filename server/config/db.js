import mongoose from 'mongoose';

const connectDB = async () => {
  const mongoURI = process.env.MONGO_URI || 'mongodb://localhost:27017/portfolio';

  try {
    const conn = await mongoose.connect(mongoURI, {
      serverSelectionTimeoutMS: 5000, // Timeout after 5s instead of hanging
    });
    console.log(`🍃 MongoDB connected successfully: ${conn.connection.host}`);
  } catch (error) {
    console.error(`❌ MongoDB Connection Error: ${error.message}`);
    console.warn(
      '⚠️  Make sure MongoDB is running locally or provide a valid MongoDB Atlas URI in server/.env.\n' +
      '   Example: MONGO_URI=mongodb+srv://<username>:<password>@cluster0.mongodb.net/portfolio'
    );
  }
};

export default connectDB;

