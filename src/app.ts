import express from 'express';
import cors from 'cors';
import { json, urlencoded } from 'body-parser';

export const app = express();

app.use(cors());
app.use(json());
app.use(urlencoded({ extended: true }));

app.get('/', (req, res) => {
  res.send('Welcome to the Enterprise App API');
});
