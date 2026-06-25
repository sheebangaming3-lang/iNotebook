const connectToMongo = require('./db');
const express = require('express');
var cors = require('cors')
require('dotenv').config();

connectToMongo();
const app = express();
const port = 5000;

app.use(cors())
// app.use is a middleware jo json body me req bhejne ke liye jaruri hota h
app.use(express.json());

//Available routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/notes', require('./routes/notes'));

app.listen(port, () => {
  console.log(`iNotebook app listening on port ${port}`);
})
