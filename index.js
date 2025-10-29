const express = require('express');
const app = express();
const bodyParser = require('body-parser');

const postsRoute = require('./routes/posts');
const userRoute = require('./routes/user');
const imageRoute = require('./routes/images')

app.use(bodyParser.json());

app.use('/posts',postsRoute);
app.use('/user',userRoute); 
app.use('/images', imageRoute);

  
module.exports = app;