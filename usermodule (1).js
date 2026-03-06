const mongoose = require("mongoose");

mongoose.connect('mongodb+srv://aryan19012004_db_user:IzopTFGcRkMJpqaC@cluster0.a4z9qur.mongodb.net/');
const userSchema = new mongoose.Schema({
    name: String,
    email: String,
    password: String
});
const User = mongoose.model("User", userSchema);
module.exports = User;