const userService = require('../services/user.service');
const catchAsync = require('../utils/catchAsync');
const bcrypt = require('bcrypt');

const getProfile = catchAsync(async (req, res) => {
    const user = await userService.getProfile(req.user.id);
    res.json({
        status: 'success',
        data: user
    });
});

const updateProfile = catchAsync(async (req, res) => {
    const { name, email } = req.body;

    const user = await userService.updateUser(req.user.id, { name, email });

    res.json({
        status: 'success',
        data: user
    });
});

const changePassword = catchAsync(async (req, res) => {
    const { currentPassword, newPassword } = req.body;

    const user = await userService.findByEmail(req.user.email);
    if (!user) {
        return res.status(401).json({
            status: 'error',
            message: 'User not found'
        });
    }

    const isMatch = await user.comparePassword(currentPassword);
    if (!isMatch) {
        return res.status(401).json({
            status: 'error',
            message: 'Current password is incorrect'
        });
    }

    user.password = newPassword;
    await user.save();

    res.json({
        status: 'success',
        message: 'Password changed successfully'
    });
});

const deleteAccount = catchAsync(async (req, res) => {
    await userService.deleteUser(req.user.id);

    res.json({
        status: 'success',
        message: 'Account deleted successfully'
    });
});

module.exports = {
    getProfile,
    updateProfile,
    changePassword,
    deleteAccount
};