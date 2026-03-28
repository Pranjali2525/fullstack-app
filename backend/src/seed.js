/**
 * Seed Script — creates a demo user in MongoDB
 * Run once: node src/seed.js
 */

const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/User');

dotenv.config();

const seedUser = {
  name: 'Demo User',
  email: 'demo@novacrm.com',
  password: 'demo123',
  role: 'admin',
};

(async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connected to MongoDB');

    const existing = await User.findOne({ email: seedUser.email });
    if (existing) {
      console.log('ℹ️  Demo user already exists. Skipping.');
    } else {
      await User.create(seedUser);
      console.log('🌱 Demo user created:');
      console.log(`   Email   : ${seedUser.email}`);
      console.log(`   Password: ${seedUser.password}`);
    }

    process.exit(0);
  } catch (err) {
    console.error('❌ Seed error:', err.message);
    process.exit(1);
  }
})();
