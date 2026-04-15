import mongoose from "mongoose";

const UserSchema = new mongoose.Schema({
    email: {type: String, required: true, unique: true},
    name: {type: String, required: true},
    username: {type: String, unique: true},
    // profilePicture: {type: String},                 
    // coverPicture: {type: String},
    bio: {type: String, default: ""},
    chaiPrice: {type: Number, default: 20},
    createdAt: {type: Date, default: Date.now},
    updatedAt: {type: Date, default: Date.now},
},{timestamps: true});

// ONE LINE: Check first, then create if doesn't exist
export default mongoose.models.User || mongoose.model("User", UserSchema);