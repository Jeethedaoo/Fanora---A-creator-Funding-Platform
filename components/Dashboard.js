
"use client";

import React, { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { fetchuser, updateProfile } from "@/actions/useractions";
import { ToastContainer, toast, Bounce } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Dashboard = () => {
    const { data: session, status } = useSession();
    const router = useRouter();

    const [form, setForm] = useState({
        name: "",
        email: "",
        username: "",
        profilepic: "",
        coverpic: "",
        razorpayid: "",
        razorpaysecret: "",
    });

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        if (status === "loading") return;

        if (status === "unauthenticated") {
            router.replace("/login");
            return;
        }

        const getData = async () => {
            try {
                const username = session?.user?.username;

                if (!username) {
                    toast.error("Unable to identify your account.");
                    setLoading(false);
                    return;
                }

                const user = await fetchuser(username);

                if (!user) {
                    toast.error("Unable to load your profile.");
                    return;
                }

                setForm({
                    name: user.name || "",
                    email: user.email || "",
                    username: user.username || "",
                    profilepic: user.profilepic || "",
                    coverpic: user.coverpic || "",
                    razorpayid: user.razorpayid || "",
                    razorpaysecret: user.razorpaysecret || "",
                });
            } catch (error) {
                console.error("Dashboard loading error:", error);
                toast.error("Something went wrong while loading your profile.");
            } finally {
                setLoading(false);
            }
        };

        getData();
    }, [status, session, router]);

    const handleChange = (e) => {
        const { name, value } = e.target;

        setForm((previousForm) => ({
            ...previousForm,
            [name]: value,
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!session?.user?.username) {
            toast.error("Please log in again to update your profile.");
            return;
        }

        setSaving(true);

        try {
            const result = await updateProfile(
                form,
                session.user.username
            );

            if (result?.success) {
                toast.success("Profile updated successfully!", {
                    position: "top-right",
                    autoClose: 4000,
                    theme: "light",
                    transition: Bounce,
                });
            } else {
                toast.error(result?.error || "Profile update failed!");
            }
        } catch (error) {
            console.error("Profile update error:", error);
            toast.error("Something went wrong while updating your profile.");
        } finally {
            setSaving(false);
        }
    };

    const inputClass =
        "w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-purple-500 focus:ring-4 focus:ring-purple-100";

    const labelClass =
        "mb-2 block text-sm font-semibold text-slate-700";

    if (status === "loading" || loading) {
        return (
            <div className="flex min-h-[70vh] items-center justify-center">
                <div className="flex flex-col items-center gap-3">
                    <div
                        className="h-10 w-10 animate-spin rounded-full border-4 border-purple-100 border-t-purple-600"
                        role="status"
                        aria-label="Loading dashboard"
                    />
                    <p className="text-sm text-slate-500">
                        Loading your dashboard...
                    </p>
                </div>
            </div>
        );
    }

    if (status === "unauthenticated") {
        return null;
    }

    return (
        <main className="min-h-screen bg-slate-50 px-4 py-10 sm:px-6 lg:px-8">
            <ToastContainer
                position="top-right"
                autoClose={4000}
                hideProgressBar={false}
                newestOnTop
                closeOnClick
                pauseOnFocusLoss
                draggable
                pauseOnHover
                theme="light"
            />

            <div className="mx-auto max-w-5xl">
                {/* Dashboard heading */}
                <div className="mb-8">
                    <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-purple-600">
                        Creator workspace
                    </p>

                    <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                        Welcome to your dashboard
                    </h1>

                    <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-500 sm:text-base">
                        Manage your creator profile, customize your public
                        page, and configure your payment details.
                    </p>
                </div>

                {/* Profile overview */}
                <div className="mb-8 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                    <div className="relative h-36 bg-gradient-to-r from-purple-600 via-violet-500 to-indigo-500 sm:h-44">
                        {form.coverpic && (
                            <img
                                src={form.coverpic}
                                alt="Profile cover"
                                className="h-full w-full object-cover"
                            />
                        )}

                        <div className="absolute inset-0 bg-black/10" />
                    </div>

                    <div className="relative px-5 pb-5 sm:px-8">
                        <div className="-mt-12 flex flex-col gap-4 sm:-mt-14 sm:flex-row sm:items-end">
                            <div className="flex h-24 w-24 items-center justify-center overflow-hidden rounded-2xl border-4 border-white bg-purple-100 text-3xl font-bold text-purple-700 shadow-sm sm:h-28 sm:w-28">
                                {form.profilepic ? (
                                    <img
                                        src={form.profilepic}
                                        alt="Profile"
                                        className="h-full w-full object-cover"
                                    />
                                ) : (
                                    (form.name || form.username || "F")
                                        .charAt(0)
                                        .toUpperCase()
                                )}
                            </div>

                            <div className="pb-1">
                                <h2 className="text-xl font-bold text-slate-900">
                                    {form.name || "Your name"}
                                </h2>
                                <p className="mt-1 text-sm text-slate-500">
                                    @{form.username || "username"}
                                </p>
                            </div>
                        </div>

                        <div className="mt-5 flex flex-wrap gap-3">
                            <button
                                type="button"
                                onClick={() =>
                                    router.push(`/${session?.user?.username}`)
                                }
                                className="rounded-xl bg-purple-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-purple-700 focus:outline-none focus:ring-4 focus:ring-purple-200"
                            >
                                View public page
                            </button>

                            <span className="flex items-center text-xs text-slate-400">
                                Your profile changes appear on your public page.
                            </span>
                        </div>
                    </div>
                </div>

                {/* Profile form */}
                <form onSubmit={handleSubmit} className="space-y-6">
                    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8">
                        <div className="mb-7">
                            <h2 className="text-xl font-bold text-slate-900">
                                Personal information
                            </h2>
                            <p className="mt-1 text-sm text-slate-500">
                                Update the basic information associated with
                                your creator account.
                            </p>
                        </div>

                        <div className="grid gap-5 sm:grid-cols-2">
                            <div>
                                <label htmlFor="name" className={labelClass}>
                                    Full name
                                </label>
                                <input
                                    id="name"
                                    name="name"
                                    type="text"
                                    value={form.name}
                                    onChange={handleChange}
                                    placeholder="Enter your name"
                                    className={inputClass}
                                />
                            </div>

                            <div>
                                <label htmlFor="email" className={labelClass}>
                                    Email address
                                </label>
                                <input
                                    id="email"
                                    name="email"
                                    type="email"
                                    value={form.email}
                                    onChange={handleChange}
                                    placeholder="Enter your email"
                                    className={inputClass}
                                />
                            </div>

                            <div className="sm:col-span-2">
                                <label
                                    htmlFor="username"
                                    className={labelClass}
                                >
                                    Username
                                </label>
                                <input
                                    id="username"
                                    name="username"
                                    type="text"
                                    value={form.username}
                                    onChange={handleChange}
                                    placeholder="Choose a username"
                                    className={inputClass}
                                />
                                <p className="mt-2 text-xs text-slate-400">
                                    Your public creator page uses this username.
                                </p>
                            </div>
                        </div>
                    </section>

                    {/* Images */}
                    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8">
                        <div className="mb-7">
                            <h2 className="text-xl font-bold text-slate-900">
                                Profile appearance
                            </h2>
                            <p className="mt-1 text-sm text-slate-500">
                                Add image URLs to personalize your creator page.
                            </p>
                        </div>

                        <div className="space-y-5">
                            <div>
                                <label
                                    htmlFor="profilepic"
                                    className={labelClass}
                                >
                                    Profile picture URL
                                </label>
                                <input
                                    id="profilepic"
                                    name="profilepic"
                                    type="url"
                                    value={form.profilepic}
                                    onChange={handleChange}
                                    placeholder="https://example.com/profile.jpg"
                                    className={inputClass}
                                />
                            </div>

                            <div>
                                <label
                                    htmlFor="coverpic"
                                    className={labelClass}
                                >
                                    Cover image URL
                                </label>
                                <input
                                    id="coverpic"
                                    name="coverpic"
                                    type="url"
                                    value={form.coverpic}
                                    onChange={handleChange}
                                    placeholder="https://example.com/cover.jpg"
                                    className={inputClass}
                                />
                            </div>
                        </div>
                    </section>

                    {/* Payment settings */}
                    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8">
                        <div className="mb-7">
                            <div className="mb-3 inline-flex rounded-xl bg-purple-50 p-3 text-purple-600">
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="1.8"
                                    className="h-6 w-6"
                                    aria-hidden="true"
                                >
                                    <rect
                                        x="3"
                                        y="5"
                                        width="18"
                                        height="14"
                                        rx="2"
                                    />
                                    <path d="M3 10h18M7 15h3" />
                                </svg>
                            </div>

                            <h2 className="text-xl font-bold text-slate-900">
                                Payment settings
                            </h2>
                            <p className="mt-1 text-sm text-slate-500">
                                Connect your Razorpay account to receive
                                support from your audience.
                            </p>
                        </div>

                        <div className="space-y-5">
                            <div>
                                <label
                                    htmlFor="razorpayid"
                                    className={labelClass}
                                >
                                    Razorpay Key ID
                                </label>
                                <input
                                    id="razorpayid"
                                    name="razorpayid"
                                    type="text"
                                    value={form.razorpayid}
                                    onChange={handleChange}
                                    placeholder="Enter your Razorpay Key ID"
                                    autoComplete="off"
                                    className={inputClass}
                                />
                            </div>

                            <div>
                                <label
                                    htmlFor="razorpaysecret"
                                    className={labelClass}
                                >
                                    Razorpay Key Secret
                                </label>
                                <input
                                    id="razorpaysecret"
                                    name="razorpaysecret"
                                    type="password"
                                    value={form.razorpaysecret}
                                    onChange={handleChange}
                                    placeholder="Enter your Razorpay Key Secret"
                                    autoComplete="new-password"
                                    className={inputClass}
                                />
                                <p className="mt-2 text-xs leading-5 text-slate-400">
                                    Keep your Razorpay secret private. Never
                                    share it publicly.
                                </p>
                            </div>
                        </div>
                    </section>

                    {/* Save button */}
                    <div className="flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
                        <p className="text-xs text-slate-400">
                            Remember to save your changes before leaving.
                        </p>

                        <button
                            type="submit"
                            disabled={saving}
                            className="inline-flex items-center justify-center gap-2 rounded-xl bg-purple-600 px-8 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-purple-700 focus:outline-none focus:ring-4 focus:ring-purple-200 disabled:cursor-not-allowed disabled:opacity-60"
                        >
                            {saving ? (
                                <>
                                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                                    Saving changes...
                                </>
                            ) : (
                                "Save changes"
                            )}
                        </button>
                    </div>
                </form>
            </div>
        </main>
    );
};

export default Dashboard;