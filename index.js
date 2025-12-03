const express = require('express');
const app = express();

// PDF Requirement: Must use process.env.PORT
const port = process.env.PORT || 3000;

app.get('/', (req, res) => {
  // PDF Requirement: Return a generic message
  res.send('Hello from Node API!');
});

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});