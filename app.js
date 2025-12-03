require('dotenv').config(); // add this at top, before require('./config/db.js')
const express = require('express');
const app = express();
const port = 3000;
const routes = require('./all-routes.js');
require('./config/db.js');

// Body parser middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get('/', (req, res) => {
  res.send('Hello World!');
});
app.use(routes);
app.listen(port, () => {
  console.log(`Example app listening at http://localhost:${port}`);
});