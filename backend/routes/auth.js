const express = require("express");
const User = require('../models/User')
const router = express.Router();
const { body, validationResult } = require('express-validator');
const bcrypt = require('bcryptjs');
var jwt = require('jsonwebtoken');
var fetchuser = require('../middleware/fetchuser');

const JWT_SECRET = process.env.JWT_SECRET;

// ROUTE:1  create a User using: POST "/api/auth/createuser". No login required
router.post('/createuser',[
    body('name','Enter a valid name').isLength({ min:3 }),
    body('email','Enter a valid email').isEmail(),
    body('password','Choose a valid password').isLength({ min:5 })
], async (req, res) => {

    // if there are a errors, return Bad request and the errors
    const errors = validationResult(req);
    if(!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }
    try {
        // check whether the user with this email exist already
        let user = await User.findOne({ email: req.body.email });
        if(user){
            return res.status(400).json({
                error: "Sorry user already exists"
            })
        }
        const salt = await bcrypt.genSalt(10);
        const secPass = await bcrypt.hash(req.body.password, salt);

        user = await User.create({
            name: req.body.name,
            email: req.body.email,
            password: secPass
        });

        const data = {
            user:{
                id: user.id
            }
        }

        const authToken = jwt.sign(data, JWT_SECRET);

        res.json({ authToken });

    } catch (error) {

        console.error(error.message);

        res.status(500).send("Internal Server Error");
    }
});

//ROUTE:2  Authenticate a user using: POST "/api/auth/login". no login required
router.post('/login',[
    body('email','Enter a valid email').isEmail(),
    body('password','Password cannot be blank').notEmpty(),
], async (req, res) => {
    let success = false;
    const errors = validationResult(req);

    if(!errors.isEmpty()){
        return res.status(400).json({
            errors: errors.array()
        });
    }

    const { email, password } = req.body;
    console.log(req.body);

    try {

        let user = await User.findOne({ email });
        console.log(user);

        if(!user){
            return res.status(400).json({success, error: "Please login with correct credentials"
            });
        }

        const passwordCompare = await bcrypt.compare(
            password,
            user.password
        );
        console.log(passwordCompare);

        if(!passwordCompare){
            success= false
            return res.status(400).json({ success, error: "Please login with correct credentials"
            });
        }

        const data = {
            user:{
              id: user.id
            }
        }

        const authToken = jwt.sign(data, JWT_SECRET);
        success = true;
        res.json({ success, authToken });

    } catch (error) {

        console.error(error.message);

        res.status(500).send("Internal Server Error");
    }
});

// ROUTE:3 Get loggedin Use details using: POST "/api/auth/getuser" Login required

router.post('/getuser', fetchuser, async(req, res) => {

    try {
        const  userid = req.user.id;
        const user = await User.findById(userid).select("-password")
        res.send(user);

    } catch (error) {

        console.error(error.message);
        res.status(500).send("Internal Server Error");
    }
})

module.exports = router