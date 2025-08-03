const express = require('express');
const connectDB = require('./src/config/Database');
const cors = require('cors');
const campaignRouter = require('./src/routes/campaignRouter');
const functionalityRouter = require('./src/routes/functionalityRouter');
const sequenceRouter = require('./src/routes/sequenceRouter');
const userRouter = require('./src/routes/userRouter');

const app = express();
app.use(express.json());
app.use(cors());

//routing
app.use('/', campaignRouter);
app.use('/', functionalityRouter);
app.use('/', sequenceRouter);
app.use('/', userRouter);

connectDB().then(() => {
  console.log('Database connected...');

  app.listen(3333, () => {
    console.log('Server started...');
  });
});
