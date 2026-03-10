const bcrypt = require('bcryptjs');
const User = require('../models/user');

async function register(req, res) {
    try {
        const { name, email, password, age, role} = req.body;
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);
        const user = new User({ name, email, password: hashedPassword, age, role });
        await user.save();

        res.status(201).json({
            success: true,
            message: 'User registered successfully',
            data: {id: user._id, name: user.name, email: user.email, role: user.role}
        });
    } catch (error) {
        if (error.code === 11000) {
            return res.status(409).json({success: false, message:'Email already rgistered'});
        }
        res.status(400).json({success:false, message:error.message});
    }
}

async function login(req, res) {
    try {
        const { email, password} = req.body;

        const user = await User.findOne({email});
        if (!user) {
            return res.status(401).json({ success:false, message:'Invalid email or password'});
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(401).json({ success: false, message: 'Invalid email or password'});
        }

        res.status(200).json({
            success: true,
            message:'login successful',
            data: {id: user._id, name: user.name, email: user.email, role:user.role}
        });
    } catch (error) {
        res.status(500).json({success: false, message:error.message})
    }
}

module.exports = { register, login };