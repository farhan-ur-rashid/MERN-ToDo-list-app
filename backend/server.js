const express = require('express');
const cors = require('cors');
const connectDB = require('./config/database');
const taskRoutes = require('./routes/taskroutes');

const app = express();

connectDB();

app.use(cors());
app.use(express.json());


app.get('/', (req, res) => {
    res.send("your route is working");
});

app.use('/api/tasks', taskRoutes);


const port = 5000;

app.listen(port, () => {
    console.log(`Server running on port ${port}`);
});