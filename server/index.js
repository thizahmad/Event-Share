import dns from 'dns';
dns.setDefaultResultOrder('ipv4first');


import express from 'express';
import bodyParser from 'body-parser';
import cors from 'cors';
import mongoose from 'mongoose';

import postRoutes from './routes/posts.js';

const app = express();


app.use(bodyParser.json({ limit: "30mb", extended: true }));
app.use(bodyParser.urlencoded({ limit: "30mb", extended: true }));
app.use(cors());
app.use('/posts', postRoutes);

const CONNECTION_URL = 'mongodb+srv://USERNAME:PASSWORD@cluster0.w3bn8uh.mongodb.net/memories';
const PORT = process.env.PORT || 5000;

mongoose.connect(CONNECTION_URL)
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.log('Mongo error:', err.message));

app.listen(PORT, () => {
  console.log(`Server running on port: ${PORT}`);
});



