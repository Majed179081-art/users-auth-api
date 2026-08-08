const jwt = require('jsonwebtoken');
const userService = require('../services/user.service');
const catchAsync = require('../utils/catchAsync');

const protect = catchAsync(async (req, res, next) => {
    let token;

    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
        token = req.headers.authorization.split(' ')[1];
    }

    if (!token) {
        return res.status(401).json({
            status: 'error',
            message: 'You are not logged in'
        });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const user = await userService.findById(decoded.id);
    if (!user) {
        return res.status(401).json({
            status: 'error',
            message: 'User no longer exists'
        });
    }

    req.user = user;
    next();
});

module.exports = { protect };