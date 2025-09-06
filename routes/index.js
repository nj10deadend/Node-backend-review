import express from 'express';

const router = express.Router();

// Home route
router.get('/', (req, res) => {
    // res.render('index', { title: 'Home' });
    // res.send('Welcome to the Home Page');
    res.render('index', { title: 'Home' });
    // res.sendStatus(200);
});



export default router;