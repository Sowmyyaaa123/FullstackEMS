const mongoose = require('mongoose');

const connectDB = async () => {
  if (!process.env.MONGO_URI) {
    console.error('MongoDB configuration error: MONGO_URI is not set in backend/.env');
    process.exit(1);
  }

  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB connected');
  } catch (error) {
    const errorCode = error.code || error.cause?.code || 'unknown';
    const errorText = `${error.name || ''} ${error.message || ''}`.toLowerCase();
    let category = 'MongoDB configuration or server error';

    if (errorCode === 'ECONNREFUSED' || error.name === 'MongoServerSelectionError' || errorText.includes('querysrv')) {
      category = 'DNS or network access error';
    } else if (errorCode === 18 || errorText.includes('authentication failed')) {
      category = 'MongoDB authentication error';
    } else if (errorText.includes('whitelist') || errorText.includes('not authorized')) {
      category = 'MongoDB Atlas access or authorization error';
    }

    console.error(`MongoDB connection failed (${category})`);
    console.error(`MongoDB error code: ${errorCode}`);
    console.error(`MongoDB error: ${error.message}`);
    process.exit(1);
  }
};

module.exports = connectDB;
