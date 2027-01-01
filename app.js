const express = require('express');
const app = express();
const port = 3000;

app.get('/', (req, res) => {
  res.send('welcome to fortune cloud');
});

app.listen(port, () => {
  console.log(`App listening at http://localhost:${port}`);
});
