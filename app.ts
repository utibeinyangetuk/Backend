import express from 'express';
import googleauthRoutes from './middleware/google-auth';
import userRoutes from './routes/users';
const app = express();
app.use(express.json()); //when you want to get data from req.body
app.use(express.urlencoded());
app.use('/users', userRoutes); //users route
app.use('/auth', googleauthRoutes); //authentication route with google that i have not implemented yet

export default app;
