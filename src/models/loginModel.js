const loginModel = new mongoose.Schema({
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true }
});

const login = mongoose.model('login', loginModel);
module.exports = login;