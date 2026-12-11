
"use client"

import React, { useEffect } from 'react'
import { useSession, signIn } from "next-auth/react"
import { useRouter } from 'next/navigation'

const Login = () => {
  const { data: session, status } = useSession()
  const router = useRouter()

  useEffect(() => {
    if (status === "authenticated") {
      router.replace('/dashboard')
    }
  }, [status, router])

  const handleGitHubLogin = () => {
    signIn("github", { callbackUrl: "/dashboard" })
  }

  if (status === "loading" || status === "authenticated") {
    return (
      <main className="flex min-h-[65vh] items-center justify-center px-6">
        <div className="text-center">
          <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-purple-200 border-t-purple-600" />
          <p className="mt-4 text-sm font-medium text-slate-600">
            {status === "authenticated"
              ? "Redirecting to your dashboard..."
              : "Checking your session..."}
          </p>
        </div>
      </main>
    )
  }

  return (
    <main className="relative flex min-h-[75vh] items-center justify-center overflow-hidden bg-slate-50 px-5 py-16">

      {/* Background decoration */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-10 h-72 w-72 rounded-full bg-purple-200/50 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 bottom-0 h-80 w-80 rounded-full bg-indigo-200/50 blur-3xl"
      />

      {/* Login card */}
      <section className="relative z-10 w-full max-w-md rounded-3xl border border-slate-200 bg-white p-8 shadow-xl shadow-slate-200/60 sm:p-10">

        <div className="text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-purple-100">
            <img
              src="/fanora-icon.png"
              alt=""
              width={44}
              height={44}
              className="object-contain"
            />
          </div>

          <h1 className="mt-6 text-3xl font-extrabold tracking-tight text-slate-900">
            Welcome to Fanora
          </h1>

          <p className="mt-3 text-sm leading-6 text-slate-500">
            Sign in to support your favorite creators or start
            building your own community.
          </p>
        </div>

        <div className="my-8 flex items-center gap-4">
          <div className="h-px flex-1 bg-slate-200" />
          <span className="text-xs font-medium uppercase tracking-wider text-slate-400">
            Continue with
          </span>
          <div className="h-px flex-1 bg-slate-200" />
        </div>

        <button
          onClick={handleGitHubLogin}
          type="button"
          className="flex w-full items-center justify-center gap-3 rounded-xl bg-slate-900 px-5 py-3.5 font-semibold text-white shadow-md transition duration-200 hover:-translate-y-0.5 hover:bg-slate-800 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-slate-500 focus:ring-offset-2 active:translate-y-0"
        >
          <svg
            className="h-5 w-5"
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
          >
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M12 .75a11.25 11.25 0 0 0-3.56 21.92c.56.1.77-.24.77-.54v-2.1c-3.14.68-3.8-1.33-3.8-1.33-.51-1.3-1.25-1.65-1.25-1.65-1.02-.7.08-.69.08-.69 1.13.08 1.73 1.16 1.73 1.16 1 1.72 2.63 1.23 3.27.94.1-.73.4-1.23.71-1.52-2.5-.29-5.13-1.25-5.13-5.56 0-1.23.44-2.23 1.16-3.02-.12-.29-.5-1.43.11-2.98 0 0 .95-.3 3.1 1.15a10.8 10.8 0 0 1 5.64 0c2.15-1.45 3.1-1.15 3.1-1.15.62 1.55.23 2.69.11 2.98.72.79 1.16 1.79 1.16 3.02 0 4.32-2.63 5.27-5.14 5.55.4.35.76 1.03.76 2.08v3.12c0 .3.2.65.78.54A11.25 11.25 0 0 0 12 .75Z"
            />
          </svg>
          Sign in with GitHub
        </button>

        <p className="mt-6 text-center text-xs leading-5 text-slate-400">
          By continuing, you agree to use Fanora responsibly
          and support a positive creator community.
        </p>

      </section>
    </main>
  )
}

export default Login