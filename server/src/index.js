const express = require("express");
const cors = require('cors');
const students = require("./constants/index")
const app = express();

const PORT = process.env.PORT || 8081;

//Middlewares
app.use(express.json());
app.use(cors());

app.get('/', (req, res) => {
    res.json({message: "Hello World"})
})

app.get('/api/students', (req, res) => {
    res.json(students)
})

app.listen(PORT, () => {
    console.log(`SERVER IS RUNNING ON PORT ${PORT}`);
});