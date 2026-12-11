
"use client";

import React, { useState } from "react";
import { useSession, signOut } from "next-auth/react";
import Link from "next/link";

const Navbar = () => {
  const { data: session } = useSession();
  const [showdropdown, setshowdropdown] = useState(false);

  const closeDropdown = () => {
    setshowdropdown(false);
  };

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-slate-200 bg-white/95 shadow-sm backdrop-blur-md">

      <div className="mx-auto flex min-h-16 max-w-7xl flex-col items-center justify-between gap-3 px-5 py-3 sm:flex-row sm:px-8">

        {/* Logo */}
        <Link
          href="/"
          className="flex items-center gap-2 transition-opacity hover:opacity-80"
          aria-label="Fanora home"
          onClick={closeDropdown}
        >
          <img
            className="h-10 w-10 object-contain"
            src="/fanora-icon.png"
            width={40}
            height={40}
            alt=""
          />

          <span className="text-2xl font-extrabold tracking-tight text-slate-900">
            Fanora<span className="text-purple-600">.</span>
          </span>
        </Link>

        {/* Navigation */}
        <div className="flex w-full flex-col items-center gap-3 sm:w-auto sm:flex-row sm:gap-5">

          <Link
            href="/about"
            className="text-sm font-medium text-slate-600 transition-colors hover:text-purple-600"
            onClick={closeDropdown}
          >
            About
          </Link>

          {!session ? (
            /* Logged-out state */
            <Link
              href="/login"
              className="inline-flex min-h-10 items-center justify-center rounded-xl bg-purple-600 px-6 py-2 text-sm font-semibold text-white shadow-sm shadow-purple-600/20 transition duration-200 hover:-translate-y-0.5 hover:bg-purple-700 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-600 focus-visible:ring-offset-2"
            >
              Login
            </Link>
          ) : (
            /* Logged-in state */
            <div className="relative w-full sm:w-auto">

              <button
                id="account-menu-button"
                type="button"
                onClick={() => setshowdropdown(!showdropdown)}
                aria-expanded={showdropdown}
                aria-haspopup="true"
                aria-controls="account-menu"
                className="flex min-h-10 w-full items-center justify-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm transition duration-200 hover:border-purple-200 hover:bg-purple-50 hover:text-purple-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-600 focus-visible:ring-offset-2 sm:w-auto"
              >
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-purple-100 text-xs font-bold uppercase text-purple-700">
                  {session.user?.name?.charAt(0) ||
                    session.user?.email?.charAt(0) ||
                    "U"}
                </span>

                <span className="max-w-[180px] truncate">
                  {session.user?.email || "My Account"}
                </span>

                <svg
                  className={`h-4 w-4 transition-transform duration-200 ${
                    showdropdown ? "rotate-180" : ""
                  }`}
                  aria-hidden="true"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                >
                  <path
                    d="m6 9 6 6 6-6"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>

              {/* Account Dropdown */}
              {showdropdown && (
                <div
                  id="account-menu"
                  role="menu"
                  aria-labelledby="account-menu-button"
                  className="absolute right-0 top-full z-50 mt-3 w-full min-w-52 overflow-hidden rounded-xl border border-slate-200 bg-white p-2 shadow-xl shadow-slate-900/10 sm:w-56"
                >

                  <div className="border-b border-slate-100 px-3 py-3">
                    <p className="text-xs font-medium text-slate-400">
                      Signed in as
                    </p>

                    <p className="mt-1 truncate text-sm font-semibold text-slate-800">
                      {session.user?.email}
                    </p>
                  </div>

                  <div className="space-y-1 py-2">

                    <Link
                      href="/dashboard"
                      role="menuitem"
                      onClick={closeDropdown}
                      className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:bg-purple-50 hover:text-purple-700"
                    >
                      <svg
                        className="h-5 w-5"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        aria-hidden="true"
                      >
                        <rect x="3" y="3" width="8" height="8" rx="2" />
                        <rect x="13" y="3" width="8" height="5" rx="2" />
                        <rect x="13" y="10" width="8" height="11" rx="2" />
                        <rect x="3" y="13" width="8" height="8" rx="2" />
                      </svg>

                      Dashboard
                    </Link>

                    <Link
                      href={`/${session.user.username}`}
                      role="menuitem"
                      onClick={closeDropdown}
                      className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:bg-purple-50 hover:text-purple-700"
                    >
                      <svg
                        className="h-5 w-5"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        aria-hidden="true"
                      >
                        <circle cx="12" cy="8" r="4" />
                        <path
                          d="M5 21v-2a7 7 0 0 1 14 0v2"
                          strokeLinecap="round"
                        />
                      </svg>

                      Your Page
                    </Link>

                  </div>

                  <div className="border-t border-slate-100 pt-2">
                    <button
                      type="button"
                      role="menuitem"
                      onClick={() => {
                        closeDropdown();
                        signOut();
                      }}
                      className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-red-600 transition-colors hover:bg-red-50"
                    >
                      <svg
                        className="h-5 w-5"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        aria-hidden="true"
                      >
                        <path
                          d="M10 17l5-5-5-5M15 12H3"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                        <path
                          d="M12 3h6a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-6"
                          strokeLinecap="round"
                        />
                      </svg>

                      Sign Out
                    </button>
                  </div>

                </div>
              )}

            </div>
          )}

        </div>
      </div>
    </nav>
  );
};

export default Navbar;