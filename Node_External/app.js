const express = require('express');
const mongoose = require('mongoose');

const app = express();

app.get("/", (req, res) =>{
    res.send('Home');
})

app.get("/event/new", (req, res) => {
    res.send(`New Event Added`);
})

app.get("/event/register", (req, res) => {
    res.send('New User Registering');
})

app.listen(3000, () => {
    console.log("Server Started");
})



