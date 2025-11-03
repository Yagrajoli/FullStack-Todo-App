import express from 'express';
import cors from "cors";
import { configDotenv } from 'dotenv';
import todoRoutes from  "./routes/todo.routes.js" 
configDotenv();

const app = express();

const PORT = process.env.PORT || 5000;

// middlewares
app.use(express.json({limit: '50kb'}));
app.use(express.urlencoded({ extended: true, limit: '50kb' }));
app.use(cors({
  origin:'*',
  methods:['GET','POST','PUT','DELETE','PATCH'],
  allowedHeaders:['Content-Type','Authorization']
}))


// routes

  
app.use('/api/', todoRoutes);

app.get('/', (req, res) => {
  res.send('Hello, World!');
});


app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
