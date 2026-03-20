import mongoose from 'mongoose';
import dotenv from 'dotenv';
dotenv.config();

const testConn = async () => {
  try {
    console.log('Testing connection to:', process.env.MONGODB_URI.replace(/:([^:@]+)@/, ':****@'));
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connection Successful!');
    process.exit(0);
  } catch (err) {
    console.error('Connection Failed:', err.message);
    process.exit(1);
  }
};

testConn();
