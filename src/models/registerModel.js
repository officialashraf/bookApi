 import mongoose from 'mongoose';
 
const registerModel = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true
    },
    role: {
        type: String,
        enum: ['customer', 'organizer'],
        default: 'customer'
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

const register = mongoose.model('register', registerModel);

export default register;