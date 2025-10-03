import express from 'express';
import cors from 'cors';
import { connectDB } from './config/db.js';
import foodRoute from './routes/foodRoute.js';
import userRouter from './routes/userRoute.js';
import cartRouter from './routes/cartRoute.js';
import 'dotenv/config.js';



//app config
const app = express();
const port = 4000;

app.use(express.json());
app.use(cors());

//DB connection
connectDB();

//api endpoints
app.use("/api/food", foodRoute)
app.use("/images", express.static("uploads"));
app.use("/api/user",userRouter);
app.use("/api/cart", cartRouter)

app.get('/', (req, res) => {
    res.send('API is running....');
})


app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});

//mongodb+srv://abhisheksingh9508539045_db_user:HtxiRZofvh783qFW@cluster0.7dricgt.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0