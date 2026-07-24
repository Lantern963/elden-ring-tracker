import express from 'express';

const app = express();
const port = 3000;

app.get("/death", (req, res) => {
    const messageObj = {
        message: "You have died: 69 times"
    }
    res.json(messageObj);
})

app.listen(port, () => {
    console.log(`Server is running at port : ${port}`);
})