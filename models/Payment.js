
import mongoose from "mongoose";

const { Schema, model } = mongoose;

const PaymentSchema = new Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true,
        },

        to_user: {
            type: String,
            required: true,
            trim: true,
            index: true,
        },

        oid: {
            type: String,
            required: true,
            unique: true,
            trim: true,
        },

        message: {
            type: String,
            default: "",
            trim: true,
            maxlength: 500,
        },

        amount: {
            type: Number,
            required: true,
            min: 1,
        },

        done: {
            type: Boolean,
            default: false,
            index: true,
        },
    },
    {
        timestamps: true,
    }
);

// Reuse the existing model during Next.js hot reloads.
const Payment =
    mongoose.models.Payment || model("Payment", PaymentSchema);

export default Payment;