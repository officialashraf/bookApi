import express from 'express';
import customerRouter from './src/routers/customerRouter.js';
import connectDB from './src/config/database.js';

const app = express();
// For JSON data
app.use(express.json());

// For URL-encoded data (from HTML forms)
app.use(express.urlencoded({ extended: true }))
const PORT = process.env.PORT || 3000;

    // Connect to the database
 connectDB();

app.use('/customer', customerRouter); 

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});