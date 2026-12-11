
import React from 'react'
import Link from 'next/link'

const About = () => {
  return (
    <main className="relative min-h-screen overflow-hidden bg-slate-50 px-6 py-16 md:py-24">
      <div className="relative z-10 mx-auto max-w-5xl">

        {/* Introduction */}
        <section className="mx-auto max-w-3xl text-center">
          <span className="inline-block rounded-full border border-purple-200 bg-purple-50 px-4 py-2 text-sm font-semibold text-purple-700">
            About Fanora
          </span>

          <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-slate-900 md:text-6xl">
            Where passion meets{' '}
            <span className="text-purple-600">support.</span>
          </h1>

          <p className="mt-6 text-lg leading-8 text-slate-600 md:text-xl">
            Fanora is a platform for creators to get funded by their
            supporters. We provide a space for creators to share their work,
            connect with their audience, and receive support for their
            creative endeavors.
          </p>

          <Link
            href="/login"
            className="mt-9 inline-flex items-center justify-center rounded-xl bg-purple-600 px-7 py-3.5 font-semibold text-white shadow-lg shadow-purple-200 transition hover:-translate-y-0.5 hover:bg-purple-700 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2"
          >
            Get Started
            <span className="ml-2" aria-hidden="true">→</span>
          </Link>
        </section>

        {/* Mission */}
        <section className="mt-20 grid gap-6 md:grid-cols-2">
          <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm md:p-10">
            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-purple-100 text-2xl">
              🎯
            </div>
            <h2 className="text-2xl font-bold text-slate-900">
              Our Mission
            </h2>
            <p className="mt-4 leading-7 text-slate-600">
              Our mission is to empower creators and help them succeed in
              their creative endeavors by giving them a space to receive
              support from their audience.
            </p>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm md:p-10">
            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-purple-100 text-2xl">
              💜
            </div>
            <h2 className="text-2xl font-bold text-slate-900">
              Our Purpose
            </h2>
            <p className="mt-4 leading-7 text-slate-600">
              We aim to connect creators with the people who believe in
              their work, making it easier for supporters to contribute
              and encourage creativity.
            </p>
          </div>
        </section>

        {/* Closing section */}
        <section className="mt-16 rounded-3xl bg-slate-900 px-7 py-12 text-center text-white md:px-12 md:py-16">
          <h2 className="text-3xl font-bold md:text-4xl">
            Creativity deserves support.
          </h2>
          <p className="mx-auto mt-4 max-w-2xl leading-7 text-slate-300">
            Be part of a community where creators can share their passion
            and supporters can make a difference.
          </p>
          <Link
            href="/login"
            className="mt-8 inline-flex rounded-xl bg-purple-500 px-7 py-3.5 font-semibold text-white transition hover:bg-purple-400 focus:outline-none focus:ring-2 focus:ring-purple-300 focus:ring-offset-2 focus:ring-offset-slate-900"
          >
            Join Fanora
          </Link>
        </section>

      </div>
    </main>
  )
}

export default About

export const metadata = {
  title: 'About - Fanora',
  description:
    'Learn about Fanora, a platform connecting creators with supporters.',
}