import dotenv from 'dotenv';
import app from './app.js';
import connectDb from './db/db.js';

dotenv.config();

connectDb();

const PORT = process.env.PORT;
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});

// .then(() => {
//   const PORT = process.env.PORT;
//   app.listen(PORT, () => {
//     console.log(`🚀 Server running at http://localhost:${PORT}`);
//   });
// })
// .catch((err) => {
//   console.error('❌ Error in DB connection:', err.message);
//   process.exit(1); // stop server if DB fails
// });

// optional: handle shutdown
process.on('SIGINT', async () => {
  console.log('Shutting down gracefully...');
  process.exit(0);
});
