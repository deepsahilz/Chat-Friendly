import mongoose from 'mongoose';

const READY_STATES = {
  0: 'disconnected',
  1: 'connected',
  2: 'connecting',
  3: 'disconnecting',
};

let lastError = null;

mongoose.connection.on('connected', () => {
  lastError = null;
});

mongoose.connection.on('error', (err) => {
  lastError = err.message;
});

mongoose.connection.on('disconnected', () => {
  if (!lastError) {
    lastError = 'MongoDB disconnected';
  }
});

export const isDBConnected = () => mongoose.connection.readyState === 1;

export const getDBStatus = () => {
  const readyState = mongoose.connection.readyState;
  const connected = readyState === 1;
  const state = READY_STATES[readyState] || 'unknown';

  let message = 'Database connected';
  if (!connected) {
    if (!process.env.MONGO_URI) {
      message = 'MONGO_URI is missing. Copy server/.env.example to server/.env and set your MongoDB connection string.';
    } else if (readyState === 2) {
      message = 'Connecting to MongoDB...';
    } else {
      message = lastError
        ? `Database not connected: ${lastError}`
        : 'Database is not connected. Verify MONGO_URI in server/.env and that MongoDB is reachable.';
    }
  }

  return { connected, state, message };
};

const connectDB = async () => {
  if (!process.env.MONGO_URI) {
    lastError = 'MONGO_URI is not defined in server/.env';
    console.error(`[DB] ${lastError}. Copy server/.env.example to server/.env and set MONGO_URI.`);
    return;
  }

  try {
    const conn = await mongoose.connect(process.env.MONGO_URI);
    lastError = null;
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    lastError = error.message;
    console.error(`[DB] MongoDB connection failed: ${error.message}`);
    console.error('[DB] Server is still running so the UI can report this error. Check MONGO_URI in server/.env.');
  }
};

export default connectDB;