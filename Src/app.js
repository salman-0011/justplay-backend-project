import express from 'express';
import cookieParser from 'cookie-parser';
import cors from 'cors';

const app = express();

app.use(cors({
    origin: '*',
    credentials: true
}));


app.use(express.json({limit : ' 16kb' })); //allowing limited json
app.use(express.urlencoded({ extended: true , limit : '16kb'})); // url encoding when data coming from url 
app.use(express.static('public')); // for keeping public assets in the server 
app.use(cookieParser());


//routes import


import userRouter from './routes/user.routes.js';
 



//routes desclaration

app.use('/api/v1/users' , userRouter);
export { app };  