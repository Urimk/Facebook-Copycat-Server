const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors')
const mongoose = require('mongoose');
const userRoutes = require('./routes/userRoutes');
const postRoutes = require('./routes/postRoutes');
const friendRoutes = require('./routes/friendshipRoutes');
const { initBloom } = require('./services/bloomService');
require('dotenv').config();

//initialize the bloom filter
const initValues = process.env.INIT_VALUES;
var urlList = process.env.URL_LIST;
urlList = urlList.split(',');
initBloom(initValues, urlList);


const app = express();
const port = 3001;

app.use(cors());
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

app.use(express.static('public'));
app.use('/api/posts', postRoutes);
app.use('/api/users', userRoutes);
app.use('/api/users', friendRoutes);
app.use('/api/', userRoutes);

  
  

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});

mongoose.connect('mongodb://localhost:27017/Facebook', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

const db = mongoose.connection;

db.on('error', console.error.bind(console, 'MongoDB connection error:'));
db.once('open', () => {
  console.log('Connected to MongoDB');
});
