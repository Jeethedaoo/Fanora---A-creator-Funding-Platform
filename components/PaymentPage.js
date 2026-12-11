
"use client";

import React, { useEffect, useState } from "react";
import Script from "next/script";
import { fetchuser, fetchpayments, initiate } from "@/actions/useractions";
import { useSearchParams } from "next/navigation";
import { useRouter } from "next/navigation";
import { ToastContainer, toast, Bounce } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const PaymentPage = ({ username }) => {
    const [paymentform, setPaymentform] = useState({
        name: "",
        message: "",
        amount: "",
    });

    const [currentUser, setCurrentUser] = useState({});
    const [payments, setPayments] = useState([]);
    const [loading, setLoading] = useState(true);
    const [paying, setPaying] = useState(false);
    const [scriptLoaded, setScriptLoaded] = useState(false);

    const searchParams = useSearchParams();
    const router = useRouter();

    useEffect(() => {
        const getData = async () => {
            try {
                const user = await fetchuser(username);

                if (!user) {
                    toast.error("Creator not found!");
                    return;
                }

                setCurrentUser(user);

                console.log("Profile picture:", user.profilepic);
console.log("Cover picture:", user.coverpic);

                const dbpayments = await fetchpayments(username);
                setPayments(dbpayments || []);
            } catch (error) {
                console.error("Payment page loading error:", error);
                toast.error("Unable to load creator page.");
            } finally {
                setLoading(false);
            }
        };

        getData();
    }, [username]);

    useEffect(() => {
        if (searchParams.get("paymentdone") === "true") {
            toast.success("Thank you for supporting this creator!", {
                position: "top-right",
                autoClose: 5000,
                theme: "light",
                transition: Bounce,
            });

            router.replace(`/${username}`, { scroll: false });
        }
    }, [searchParams, router, username]);

    const handleChange = (e) => {
        const { name, value } = e.target;

        setPaymentform((previousForm) => ({
            ...previousForm,
            [name]: value,
        }));
    };

    const validateForm = () => {
        if (paymentform.name.trim().length < 3) {
            toast.error("Please enter a name with at least 3 characters.");
            return false;
        }

        if (paymentform.message.trim().length < 4) {
            toast.error("Please enter a message with at least 4 characters.");
            return false;
        }

        return true;
    };

    const pay = async (amount) => {
        if (!validateForm()) return;

        if (!scriptLoaded || typeof window.Razorpay === "undefined") {
            toast.error("Payment service is still loading. Please try again.");
            return;
        }

        if (!currentUser.razorpayid) {
            toast.error("This creator has not configured payment details yet.");
            return;
        }

        if (!Number.isFinite(amount) || amount < 100) {
            toast.error("Please enter a valid payment amount.");
            return;
        }

        setPaying(true);

        try {
            // Create a Razorpay order through the server action.
            const order = await initiate(
                amount,
                username,
                {
                    name: paymentform.name.trim(),
                    message: paymentform.message.trim(),
                }
            );

            if (!order?.id) {
                throw new Error("Unable to create payment order.");
            }

            // Open Razorpay Checkout using the generated order ID.
            const options = {
                key: currentUser.razorpayid,
                amount,
                currency: "INR",
                name: "Fanora",
                description: `Support for @${username}`,
                image: "/fanora-icon.png",
                order_id: order.id,
                callback_url: `${process.env.NEXT_PUBLIC_URL}/api/razorpay`,
                prefill: {
                    name: paymentform.name.trim(),
                },
                notes: {
                    message: paymentform.message.trim(),
                },
                theme: {
                    color: "#7c3aed",
                },
                modal: {
                    ondismiss: () => {
                        setPaying(false);
                    },
                },
            };

            const razorpay = new window.Razorpay(options);

            razorpay.on("payment.failed", (response) => {
                console.error("Razorpay payment failed:", response.error);
                toast.error("Payment failed. Please try again.");
                setPaying(false);
            });

            razorpay.open();
        } catch (error) {
            console.error("Payment initiation error:", error);
            toast.error(error.message || "Unable to start payment.");
            setPaying(false);
        }
    };

    const totalRaised = payments.reduce(
        (total, payment) => total + Number(payment.amount || 0),
        0
    );

    const isFormValid =
        paymentform.name.trim().length >= 3 &&
        paymentform.message.trim().length >= 4;

    if (loading) {
        return (
            <div className="flex min-h-[70vh] items-center justify-center">
                <div className="flex flex-col items-center gap-3">
                    <div
                        className="h-10 w-10 animate-spin rounded-full border-4 border-purple-100 border-t-purple-600"
                        role="status"
                        aria-label="Loading creator page"
                    />
                    <p className="text-sm text-slate-500">
                        Loading creator page...
                    </p>
                </div>
            </div>
        );
    }

    if (!currentUser.username) {
        return (
            <div className="flex min-h-[60vh] items-center justify-center px-4">
                <div className="text-center">
                    <h1 className="text-2xl font-bold text-slate-900">
                        Creator not found
                    </h1>
                    <p className="mt-2 text-slate-500">
                        This creator page may no longer be available.
                    </p>
                </div>
            </div>
        );
    }

    return (
        <>
            <ToastContainer
                position="top-right"
                autoClose={5000}
                hideProgressBar={false}
                newestOnTop
                closeOnClick
                pauseOnFocusLoss
                draggable
                pauseOnHover
                theme="light"
            />

            <Script
                src="https://checkout.razorpay.com/v1/checkout.js"
                strategy="afterInteractive"
                onLoad={() => setScriptLoaded(true)}
                onError={() => {
                    toast.error("Unable to load the payment service.");
                }}
            />

            <main className="min-h-screen bg-slate-50 pb-20">
                {/* Creator cover */}
                <section className="relative">
                    <div className="h-52 overflow-hidden bg-gradient-to-r from-purple-700 via-violet-600 to-indigo-600 sm:h-72 lg:h-80">
                        {currentUser.coverpic && (
                            <img
                                src={currentUser.coverpic}
                                alt={`${username}'s cover`}
                                className="h-full w-full object-cover"
                            />
                        )}

                        <div className="absolute inset-0 bg-black/10" />
                    </div>

                    {/* Creator profile picture */}
                    <div className="absolute -bottom-16 left-1/2 -translate-x-1/2">
                        <div className="flex h-32 w-32 items-center justify-center overflow-hidden rounded-full border-4 border-white bg-purple-100 text-4xl font-bold text-purple-700 shadow-lg">
                            {currentUser.profilepic ? (
                                <img
                                    src={currentUser.profilepic}
                                    alt={`${username}'s profile`}
                                    className="h-full w-full object-cover"
                                />
                            ) : (
                                (currentUser.name || username)
                                    .charAt(0)
                                    .toUpperCase()
                            )}
                        </div>
                    </div>
                </section>

                {/* Creator information */}
                <section className="mx-auto max-w-5xl px-4 pt-24 text-center sm:px-6">
                    <p className="text-sm font-semibold uppercase tracking-wider text-purple-600">
                        Creator page
                    </p>

                    <h1 className="mt-2 text-3xl font-bold text-slate-900 sm:text-4xl">
                        {currentUser.name || username}
                    </h1>

                    <p className="mt-1 text-sm font-medium text-slate-500">
                        @{username}
                    </p>

                    <p className="mx-auto mt-4 max-w-xl text-sm leading-6 text-slate-600 sm:text-base">
                        Support {currentUser.name || username} and help
                        make more creative work possible.
                    </p>

                    {/* Creator statistics */}
                    <div className="mx-auto mt-8 grid max-w-xl grid-cols-2 gap-4">
                        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                            <p className="text-2xl font-bold text-slate-900">
                                {payments.length}
                            </p>
                            <p className="mt-1 text-xs font-medium text-slate-500 sm:text-sm">
                                Supporters
                            </p>
                        </div>

                        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                            <p className="text-2xl font-bold text-purple-600">
                                ₹{totalRaised.toLocaleString("en-IN")}
                            </p>
                            <p className="mt-1 text-xs font-medium text-slate-500 sm:text-sm">
                                Total raised
                            </p>
                        </div>
                    </div>
                </section>

                {/* Supporters and payment form */}
                <section className="mx-auto mt-12 grid max-w-6xl gap-6 px-4 sm:px-6 lg:grid-cols-2">
                    {/* Supporters list */}
                    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8">
                        <div className="mb-7">
                            <p className="text-sm font-semibold text-purple-600">
                                Community
                            </p>

                            <h2 className="mt-1 text-2xl font-bold text-slate-900">
                                Top supporters
                            </h2>

                            <p className="mt-2 text-sm text-slate-500">
                                People who have helped this creator along
                                the way.
                            </p>
                        </div>

                        {payments.length === 0 ? (
                            <div className="rounded-xl bg-slate-50 px-4 py-10 text-center">
                                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-purple-100 text-purple-600">
                                    <svg
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="1.8"
                                        className="h-6 w-6"
                                        aria-hidden="true"
                                    >
                                        <path d="M12 21s-8-4.5-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 6.5-8 11-8 11Z" />
                                    </svg>
                                </div>

                                <p className="mt-4 font-semibold text-slate-800">
                                    Be the first supporter!
                                </p>

                                <p className="mt-1 text-sm text-slate-500">
                                    Your support can make a difference.
                                </p>
                            </div>
                        ) : (
                            <ul className="space-y-4">
                                {payments.map((payment, index) => (
                                    <li
                                        key={payment._id || index}
                                        className="flex gap-3 rounded-xl border border-slate-100 bg-slate-50 p-4"
                                    >
                                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-purple-100 font-bold text-purple-700">
                                            {(payment.name || "S")
                                                .charAt(0)
                                                .toUpperCase()}
                                        </div>

                                        <div className="min-w-0 flex-1">
                                            <div className="flex flex-wrap items-center justify-between gap-2">
                                                <p className="font-semibold text-slate-900">
                                                    {payment.name}
                                                </p>

                                                <span className="font-bold text-purple-700">
                                                    ₹{payment.amount}
                                                </span>
                                            </div>

                                            {payment.message && (
                                                <p className="mt-1 break-words text-sm leading-5 text-slate-500">
                                                    &quot;{payment.message}&quot;
                                                </p>
                                            )}
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        )}
                    </div>

                    {/* Payment form */}
                    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8">
                        <div className="mb-7">
                            <p className="text-sm font-semibold text-purple-600">
                                Make a difference
                            </p>

                            <h2 className="mt-1 text-2xl font-bold text-slate-900">
                                Support this creator
                            </h2>

                            <p className="mt-2 text-sm text-slate-500">
                                Send a contribution and leave a message
                                to show your appreciation.
                            </p>
                        </div>

                        <form
                            onSubmit={(e) => {
                                e.preventDefault();
                                pay(Number(paymentform.amount) * 100);
                            }}
                            className="space-y-5"
                        >
                            <div>
                                <label
                                    htmlFor="supporter-name"
                                    className="mb-2 block text-sm font-semibold text-slate-700"
                                >
                                    Your name
                                </label>

                                <input
                                    id="supporter-name"
                                    name="name"
                                    type="text"
                                    value={paymentform.name}
                                    onChange={handleChange}
                                    placeholder="Enter your name"
                                    autoComplete="name"
                                    required
                                    minLength={3}
                                    className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-purple-500 focus:ring-4 focus:ring-purple-100"
                                />
                            </div>

                            <div>
                                <label
                                    htmlFor="supporter-message"
                                    className="mb-2 block text-sm font-semibold text-slate-700"
                                >
                                    Your message
                                </label>

                                <textarea
                                    id="supporter-message"
                                    name="message"
                                    value={paymentform.message}
                                    onChange={handleChange}
                                    placeholder="Write a message for the creator..."
                                    required
                                    minLength={4}
                                    rows={3}
                                    className="w-full resize-y rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-purple-500 focus:ring-4 focus:ring-purple-100"
                                />
                            </div>

                            <div>
                                <label
                                    htmlFor="supporter-amount"
                                    className="mb-2 block text-sm font-semibold text-slate-700"
                                >
                                    Contribution amount (₹)
                                </label>

                                <input
                                    id="supporter-amount"
                                    name="amount"
                                    type="number"
                                    value={paymentform.amount}
                                    onChange={handleChange}
                                    placeholder="Enter amount"
                                    min="1"
                                    step="1"
                                    required
                                    className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-purple-500 focus:ring-4 focus:ring-purple-100"
                                />
                            </div>

                            <button
                                type="submit"
                                disabled={
                                    !isFormValid ||
                                    !paymentform.amount ||
                                    Number(paymentform.amount) <= 0 ||
                                    paying
                                }
                                className="flex w-full items-center justify-center gap-2 rounded-xl bg-purple-600 px-5 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-purple-700 focus:outline-none focus:ring-4 focus:ring-purple-200 disabled:cursor-not-allowed disabled:opacity-50"
                            >
                                {paying ? (
                                    <>
                                        <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                                        Processing...
                                    </>
                                ) : (
                                    "Continue to payment"
                                )}
                            </button>
                        </form>

                        {/* Quick contribution options */}
                        <div className="mt-6">
                            <p className="mb-3 text-center text-xs font-medium text-slate-400">
                                OR CHOOSE A QUICK AMOUNT
                            </p>

                            <div className="grid grid-cols-3 gap-2">
                                {[10, 20, 30].map((amount) => (
                                    <button
                                        key={amount}
                                        type="button"
                                        disabled={!isFormValid || paying}
                                        onClick={() => pay(amount * 100)}
                                        className="rounded-xl border border-purple-200 bg-purple-50 px-3 py-3 text-sm font-semibold text-purple-700 transition hover:border-purple-400 hover:bg-purple-100 disabled:cursor-not-allowed disabled:opacity-50"
                                    >
                                        ₹{amount}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <p className="mt-5 text-center text-xs leading-5 text-slate-400">
                            Payments are securely processed through Razorpay.
                        </p>
                    </div>
                </section>
            </main>
        </>
    );
};

export default PaymentPage;