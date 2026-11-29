import 'dotenv/config'
import express from "express" 
import { MongoClient } from 'mongodb';

const app = express() 
const PORT=  8000






const client = new MongoClient(process.env.MONGODB_URI);

export async function connectToMongoDB() {

  try {
    await client.connect();
    console.log("You successfully connected to MongoDB!");
    return client;
  } 
  catch (err) {
    console.dir(err);
  }
}



app.get('/', (req, res)=> {
     res.send('welcome to studio-space server !')
})








 
app.listen(PORT, ()=> {
    console.log(`Studio-space Server running Port no ${PORT}`);
})