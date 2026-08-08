const User = require('../models/user.model');

class UserService {
    async createUser(data) {
        const user = new User(data);
        await user.save();
        return user;
    }

    async findByEmail(email) {
        return await User.findOne({ email }).select('+password');
    }

    async findById(id) {
        return await User.findById(id);
    }

    async updateUser(id, data) {
        return await User.findByIdAndUpdate(id, data, {
            new: true,
            runValidators: true
        });
    }

    async deleteUser(id) {
        return await User.findByIdAndDelete(id);
    }

    async getProfile(id) {
        return await User.findById(id).select('-password');
    }
}

module.exports = new UserService();