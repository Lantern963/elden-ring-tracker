import express from 'express';
import {dbStartConnection, dbEndConnection} from './config/dbConnection.js';

import dotenv from 'dotenv';
dotenv.config();

const app = express();
const port = process.env.PORT;

await dbStartConnection();
app.use(express.json());

app.get("/death", (req, res) => {
    const messageObj = {
        message: "You have died: 69 times"
    }
    res.json(messageObj);
})

app.listen(port, () => {
    console.log(`Server is running at port : ${port}`);
})

process.on("SIGINT", async () => {
  await dbEndConnection();
  process.exit(0);
});