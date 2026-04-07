const express = require('express');
const app = express();
const port = 8000;
app.use(express.urlencoded({ extended: true }));
const feedRoutes = require('./routes/feed');
app.use('/feed', feedRoutes);
app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
