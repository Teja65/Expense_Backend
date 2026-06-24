import dotenv from 'dotenv';
import mongoose from 'mongoose';

dotenv.config();

async function main() {
  if (!process.env.MONGO_URI) {
    throw new Error('MONGO_URI is not configured');
  }

  await mongoose.connect(process.env.MONGO_URI);

  const collection = mongoose.connection.db.collection('users');
  const indexes = await collection.indexes();
  const uidIndex = indexes.find((index) => index.name === 'uid_1');

  if (!uidIndex) {
    console.log('No stale uid_1 index found on users collection.');
    return;
  }

  await collection.dropIndex('uid_1');
  console.log('Dropped stale users.uid_1 index.');
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await mongoose.disconnect();
  });
