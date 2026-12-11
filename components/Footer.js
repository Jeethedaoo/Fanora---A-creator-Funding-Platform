
import React from 'react'
import Link from 'next/link'

const Footer = () => {
  return (
    <footer className="bg-slate-950 text-slate-300 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-5">

          {/* Brand */}
          <Link
            href="/"
            className="flex items-center gap-2 group"
            aria-label="Fanora home"
          >
            <img
              src="/fanora-icon.png"
              alt=""
              width={36}
              height={36}
              className="object-contain"
            />
            <span className="text-xl font-bold text-white group-hover:text-purple-400 transition-colors">
              Fanora
            </span>
          </Link>

          {/* Navigation */}
          <nav
            aria-label="Footer navigation"
            className="flex items-center gap-6 text-sm"
          >
            <Link
              href="/"
              className="hover:text-purple-400 transition-colors"
            >
              Home
            </Link>

            <Link
              href="/about"
              className="hover:text-purple-400 transition-colors"
            >
              About
            </Link>

            <Link
              href="/login"
              className="hover:text-purple-400 transition-colors"
            >
              Login
            </Link>
          </nav>
        </div>

        {/* Copyright */}
        <div className="mt-7 pt-5 border-t border-slate-800 text-center">
          <p className="text-sm text-slate-400">
            Copyright &copy; {new Date().getFullYear()} Fanora.
            All rights reserved.
          </p>
          <p className="mt-2 text-xs text-slate-500">
            Made for creators and the people who support them.
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer