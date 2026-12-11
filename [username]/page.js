
import React from "react";
import { notFound } from "next/navigation";
import PaymentPage from "@/components/PaymentPage";
import connectDB from "@/db/connectDb";
import User from "@/models/User";

const CreatorPage = async ({ params }) => {
    const { username } = await params;

    // Connect to MongoDB and verify that the creator exists.
    await connectDB();

    const user = await User.findOne({ username })
        .select("username name")
        .lean();

    // Display the Next.js 404 page if the creator does not exist.
    if (!user) {
        notFound();
    }

    return <PaymentPage username={username} />;
};

export default CreatorPage;

// Generate page metadata dynamically for each creator.
export async function generateMetadata({ params }) {
    const { username } = await params;

    await connectDB();

    const user = await User.findOne({ username })
        .select("username name")
        .lean();

    if (!user) {
        return {
            title: "Creator Not Found | Fanora",
            description: "This creator page could not be found on Fanora.",
        };
    }

    const creatorName = user.name || user.username;

    return {
        title: `Support ${creatorName} (@${user.username}) | Fanora`,
        description: `Visit ${creatorName}'s creator page on Fanora and support their work.`,
    };
}