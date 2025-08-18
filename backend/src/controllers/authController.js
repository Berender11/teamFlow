const bcrypt = require('bcryptjs');
const User = require('../models/User');
const generateToken = require("../utils/generateToken");

exports.register = async (req, res) => {
    try {
        const {name, email, password} = req.body || {};
        if (!name || !email || !password) {
            return res.status(404).json({ error: 'All fields (name, email, password) are required.'});
        }

        const exists = await User.findOne({ email });
        if(exists) return res.status(400).json({ error: 'Email already in use.'});

        const salt = await bcrypt.genSalt(10);
        const passwordHash = await bcrypt.hash(password, salt);

        const user = await User.create({name, email, passwordHash});
        return res.status(201).json({
            message: 'Registred successfully',
            user: {
                id: user._id,
                name: user.name, 
                email: user.email, 
                role: user.role
            },
            token: generateToken(user._id),
        });
    } catch (err) {
        console.error('Register error:', err);
        return res.status(500).json({error: 'Server error'});
    }
};

exports.login = async (req, res) => {
    try {
        const {email, password} = req.body || {};
        if (!email || !password) {
            return res.status(400).json({error: 'Email and Password are required.'});
        }

        const user = await User.findOne({ email });
        if(!user) return res.status(401).json({error: 'Invalid credentials.'});

        const ok = await bcrypt.compare(password, user.passwordHash);
        if(!ok) return res.status(401).json({error: 'Invalid credentials.'});

        //Day 1 return user info; we'll add tokens later.
        return res.json({
            message: 'Login successful',
            user: {
                id: user._id, 
                name: user.name, 
                email: user.email, 
                role: user.role
            },
            token: generateToken(user._id),
        });
    } catch (err) {
        console.error('Login error:', err);
        return res.status(500).json({error: 'Server error'});
    }
};