const User = require('../models/user');

async function getUsers(req, res) {
    try {
        const user = await User.find({});
        res.status(200).json({
            success: true,
            count: users.length,
            data: users,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }

}

async function getUser(req, res) {
    try {
        const user = await User.findById(req.params.id);
        if (!user) {
            return res.status(404).json({
                success: false,
                message: 'User not found',
            });
        }
        res.status(200).json({
            success: true,
            data: user
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
}

async function addUser(req, res) {
    try {
        const newUser = await User.create(req.body);
        res.status(201).json({
            success: true,
            message: 'User created successfully',
            data: newUser,
        });
    } catch (error) {
        if (error.code === 11000) {
            return res.status(409).json({success: false, message: 'Email already exists'});
        }
        res.status(400).json({ success:false, message: error.message});
    }
}

async function editUser(req, res) {
    try {
        const update = await User.findByIdAndUpdate(
            req.params.id,
            req.body,
            {new:true, runValidators: true}
        );

        if (!update) {
            return res.status(404).json({success: false, message:'User not found'});
        }

        res.status(200).json({success: true, message: 'User updated', data: update});
    } catch (error) {
        res.status(400).json({success: false, message: error.message});
    }
} 

async function removeUser(req, res) {
    try {
        const deleted = await User.findByIdAndDelete(req.params.id);

        if (!deleted) {
            return res.status(404).json({ success: false, message: 'User not found'});
        }

        res.status(200).json({ success: true, message: 'User deleted successfully'});
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
}

module.exports = { getUsers, getUser, addUser, editUser, removeUser };