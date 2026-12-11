
"use server";

import Razorpay from "razorpay";
import Payment from "@/models/Payment";
import connectDb from "@/db/connectDb";
import User from "@/models/User";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";

export const initiate = async (amount, to_username, paymentform) => {
    await connectDb();

    const parsedAmount = Number(amount);
    const name = paymentform?.name?.trim();
    const message = paymentform?.message?.trim();

    if (!Number.isSafeInteger(parsedAmount) || parsedAmount < 100) {
        throw new Error("Invalid payment amount");
    }

    if (
        typeof to_username !== "string" ||
        !to_username.trim() ||
        typeof name !== "string" ||
        name.length < 3 ||
        name.length > 50 ||
        typeof message !== "string" ||
        message.length < 4 ||
        message.length > 500
    ) {
        throw new Error("Invalid payment details");
    }

    const user = await User.findOne({
        username: to_username,
    }).select("+razorpayid +razorpaysecret");

    if (!user || !user.razorpayid || !user.razorpaysecret) {
        throw new Error("Razorpay credentials not configured");
    }

    const instance = new Razorpay({
        key_id: user.razorpayid,
        key_secret: user.razorpaysecret,
    });

    const order = await instance.orders.create({
        amount: parsedAmount,
        currency: "INR",
    });

    await Payment.create({
        oid: order.id,
        amount: parsedAmount / 100,
        to_user: to_username.trim(),
        name,
        message,
        done: false,
    });

    return order;
};

export const fetchuser = async (username) => {
    await connectDb();

    if (!username) return null;

    const user = await User.findOne({ username })
        .select("+razorpayid")
        .lean();

    if (!user) return null;

    return {
        ...user,
        _id: user._id.toString(),
    };
};

export const fetchpayments = async (username) => {
    await connectDb();

    const payments = await Payment.find({
        to_user: username,
        done: true,
    })
        .sort({ amount: -1 })
        .limit(10)
        .lean();

    return payments.map((payment) => ({
        _id: payment._id.toString(),
        name: payment.name,
        to_user: payment.to_user,
        oid: payment.oid,
        message: payment.message || "",
        amount: payment.amount,
        done: payment.done,
        createdAt: payment.createdAt?.toISOString() || null,
        updatedAt: payment.updatedAt?.toISOString() || null,
    }));
};

export const updateProfile = async (data, oldusername) => {
    await connectDb();

    try {
        const session = await getServerSession(authOptions);

        if (!session?.user?.email) {
            return {
                error: "You must be logged in to update your profile",
            };
        }

        const currentUser = await User.findOne({
            email: session.user.email,
        });

        if (!currentUser || currentUser.username !== oldusername) {
            return { error: "Unauthorized profile update" };
        }

        if (!data || typeof data !== "object" || Array.isArray(data)) {
            return { error: "Invalid profile data" };
        }

        const allowedFields = [
            "name",
            "username",
            "profilepic",
            "coverpic",
            "razorpayid",
        ];

        const ndata = {};

        // Update normal profile fields.
        for (const field of allowedFields) {
            if (Object.prototype.hasOwnProperty.call(data, field)) {
                if (typeof data[field] !== "string") {
                    return { error: `Invalid value for ${field}` };
                }

                ndata[field] = data[field].trim();
            }
        }

        // Update Razorpay secret ONLY when a new non-empty value is provided.
        // An empty value must never overwrite the existing secret.
        if (
            Object.prototype.hasOwnProperty.call(data, "razorpaysecret") &&
            typeof data.razorpaysecret !== "string"
        ) {
            return { error: "Invalid value for razorpaysecret" };
        }

        const newSecret = data.razorpaysecret?.trim();

        if (newSecret) {
            if (newSecret.length > 500) {
                return { error: "Invalid Razorpay secret" };
            }

            ndata.razorpaysecret = newSecret;
        }

        if (
            !ndata.username ||
            !/^[a-zA-Z0-9_]{3,30}$/.test(ndata.username)
        ) {
            return {
                error: "Username must be 3–30 characters and contain only letters, numbers, or underscores",
            };
        }

        if (ndata.name !== undefined && ndata.name.length > 60) {
            return { error: "Name is too long" };
        }

        if (
            ndata.razorpayid !== undefined &&
            ndata.razorpayid.length > 200
        ) {
            return { error: "Invalid Razorpay Key ID" };
        }

        if (oldusername !== ndata.username) {
            const existingUser = await User.findOne({
                username: ndata.username,
            });

            if (existingUser) {
                return { error: "Username already exists" };
            }
        }

        const updatedUser = await User.findOneAndUpdate(
            { username: oldusername },
            { $set: ndata },
            { new: true, runValidators: true }
        );

        if (!updatedUser) {
            return { error: "User not found" };
        }

        if (oldusername !== ndata.username) {
            await Payment.updateMany(
                { to_user: oldusername },
                { $set: { to_user: ndata.username } }
            );
        }

        return { success: true };

    } catch (error) {
        console.error("Profile update error:", error);
        return { error: "Failed to update profile" };
    }
};