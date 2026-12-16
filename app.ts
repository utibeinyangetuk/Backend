import express from 'express';
import userRoutes from './routes/users';
const app = express();
app.use(express.json()); //when you want to get data from req.body
app.use(express.urlencoded());
app.use('/users', userRoutes);

export default app;
