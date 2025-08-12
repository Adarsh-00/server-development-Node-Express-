const mongoose = require('mongoose');
const express = require('express');

const app = express();
mongoose.connect('mongodb://localhost:27017/mydatabase');

const Student = mongoose.model('class', {name: String});

const std = new Student({name: 'Alex Sab'});

std.save().then(() => {
    console.log('Student saved successfully');
}).catch(err => {
    console.error('Error saving student:', err);
});

app.get('/students', (req, res) => {
    Student.find().then(data => res.send(data));
});

app.listen(8080, () => {
    console.log('app is started at localhost:8080');
});