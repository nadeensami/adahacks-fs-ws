import mongoose from 'mongoose';

let isConnected;

export const connectDb = async () => {
  if (isConnected) return;
  console.log(`Awaiting connection to the DB at URI ${process.env.MONGODB_URI}`);
  const db = await mongoose.connect(process.env.MONGODB_URI);
  isConnected = db.connections[0].readyState;
  console.log(`Successfully connected to the DB with connection state ${isConnected}`);
  return;
};
