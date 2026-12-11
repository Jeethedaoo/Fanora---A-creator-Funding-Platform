
import mongoose from "mongoose";

const { Schema, model } = mongoose;

const UserSchema = new Schema(
    {
        email: {
            type: String,
            required: true,
            unique: true,
            trim: true,
            lowercase: true,
        },

        name: {
            type: String,
            trim: true,
            maxlength: 60,
            default: "",
        },

        username: {
            type: String,
            required: true,
            unique: true,
            trim: true,
            lowercase: true,
            minlength: 3,
            maxlength: 30,
            match: /^[a-z0-9_]+$/,
        },

        profilepic: {
            type: String,
            default: "",
        },

        coverpic: {
            type: String,
            default: "",
        },

        razorpayid: {
            type: String,
            default: "",
            select: false,
        },

        razorpaysecret: {
            type: String,
            default: "",
            select: false,
        },
    },
    {
        timestamps: true,
    }
);

const User = mongoose.models.User || model("User", UserSchema);

export default User;