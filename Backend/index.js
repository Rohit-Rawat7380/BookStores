import mongoose from 'mongoose';
import express from 'express';
import dotenv from 'dotenv';
import bookRoute from './Route/book.route.js';
import userRoute from './Route/user.route.js';
import cors from 'cors' ;

dotenv.config();

const app = express();
app.use(cors()) ;
app.use(express.json()) ;
const PORT = process.env.PORT || 4000;
const URI = process.env.MONGODBURI;

async function startServer() {
  try {

    await mongoose.connect(URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log("Successfully connected to MongoDB:", URI);

    // Define routes only after DB connection succeeds
    app.use("/book", bookRoute);
    app.use("/user", userRoute) ; 
    
    app.listen(PORT, () => {
      console.log(`Example app listening on port ${PORT}`);
    });
  } catch (error) {
    console.error("Error connecting to MongoDB:", error);
  }
}

startServer();
