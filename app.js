const express = require('express');
const webRoutes = require('./routes/web');
const apiRoutes = require('./routes/api');
const sequelize = require('./config/database');
const session = require('express-session');
const addWith = require('./middlewares/addWith');
const local = require('./middlewares/local');

// Instances
const app = express();

// Middlewares
app.use(express.urlencoded({extended: true}));
app.use(express.json());
app.use(express.static('public'));
app.use(session({secret: 'session'}));
app.use(addWith);
app.use(local);

// EJS - Template engine
app.set("view engine", "ejs");
app.set("views", "views");

// Routes
app.use('/', webRoutes);
app.use('/api', apiRoutes);

// Handler
app.use((req, res, next) => {
    res.status(404).send({status: false, message: 'Page Not Found'})
});


sequelize
    .sync({force: false}) 
    .then(() => {
        // Server
        app.listen(5000, () => {
        console.log('Server Started: 5000');
        });
    })
.catch((error) => {
    console.log('Database connection error' +error)    
});