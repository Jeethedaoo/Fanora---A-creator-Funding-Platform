
import Link from "next/link";

export default function Home() {
  return (
    <main className="w-full overflow-hidden bg-white text-slate-900">

      {/* Hero Section */}
      <section className="relative isolate flex min-h-[620px] items-center justify-center overflow-hidden bg-gradient-to-br from-purple-50 via-white to-violet-100 px-5 py-24 sm:min-h-[680px] sm:px-8">

        {/* Decorative background elements */}
        <div
          aria-hidden="true"
          className="absolute -right-24 -top-24 -z-10 h-80 w-80 rounded-full bg-purple-200/50 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="absolute -bottom-32 -left-24 -z-10 h-96 w-96 rounded-full bg-violet-200/40 blur-3xl"
        />

        <div className="mx-auto flex w-full max-w-4xl flex-col items-center text-center">

          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-purple-200 bg-white/80 px-4 py-2 text-sm font-medium text-purple-700 shadow-sm">
            <span className="h-2 w-2 rounded-full bg-purple-600" />
            A community built around creativity
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-slate-950 sm:text-5xl md:text-6xl lg:text-7xl">
              Your passion deserves
              <span className="block text-purple-600">
                a little support.
              </span>
            </h1>
          </div>

          <p className="mt-7 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">
            Fanora is a funding platform for creators. Share what you love,
            connect with your audience, and receive support from the people
            who believe in your work.
          </p>

          <p className="mt-3 max-w-xl text-sm leading-7 text-slate-500 sm:text-base">
            Join a community of supporters and help your favourite creators
            continue doing what they love.
          </p>

          <div className="mt-9 flex w-full flex-col justify-center gap-4 sm:w-auto sm:flex-row">

            <Link
              href="/login"
              className="inline-flex min-h-12 items-center justify-center rounded-xl bg-purple-600 px-8 py-3 text-sm font-semibold text-white shadow-lg shadow-purple-600/20 transition duration-200 hover:-translate-y-0.5 hover:bg-purple-700 hover:shadow-xl hover:shadow-purple-600/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-600 focus-visible:ring-offset-2"
            >
              Get Started
              <span className="ml-2" aria-hidden="true">→</span>
            </Link>

            <Link
              href="/about"
              className="inline-flex min-h-12 items-center justify-center rounded-xl border border-slate-200 bg-white px-8 py-3 text-sm font-semibold text-slate-700 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:border-purple-200 hover:bg-purple-50 hover:text-purple-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-600 focus-visible:ring-offset-2"
            >
              Learn More
            </Link>

          </div>

          <div className="mt-12 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-sm text-slate-500">
            <span className="flex items-center gap-2">
              <span className="text-purple-600">✓</span>
              Support independent creators
            </span>
            <span className="flex items-center gap-2">
              <span className="text-purple-600">✓</span>
              Be part of a community
            </span>
          </div>

        </div>
      </section>


      {/* Supporter Benefits Section */}
      <section className="px-5 py-20 sm:px-8 sm:py-24">

        <div className="mx-auto max-w-6xl">

          <div className="mx-auto mb-14 max-w-2xl text-center">
            <span className="text-sm font-semibold uppercase tracking-[0.2em] text-purple-600">
              Why Fanora?
            </span>

            <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
              Your fans can support you
            </h2>

            <p className="mt-4 text-base leading-7 text-slate-500">
              Great things happen when creators and supporters come together.
              Build meaningful connections around the work you love.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">

            {/* Card 1 */}
            <article className="group flex flex-col items-center rounded-2xl border border-slate-200 bg-white px-7 py-9 text-center shadow-sm transition duration-300 hover:-translate-y-1 hover:border-purple-200 hover:shadow-xl hover:shadow-purple-100/60">

              <div className="flex h-24 w-24 items-center justify-center rounded-2xl bg-purple-50 transition duration-300 group-hover:bg-purple-100">
                <img
                  src="/man.gif"
                  width={68}
                  height={68}
                  alt="Supporter illustration"
                  className="h-16 w-16 object-contain"
                />
              </div>

              <h3 className="mt-7 text-lg font-bold text-slate-900">
                Build a Community
              </h3>

              <p className="mt-3 max-w-xs text-sm leading-7 text-slate-500">
                Bring your supporters together and create meaningful
                connections with people who appreciate your work.
              </p>

            </article>


            {/* Card 2 */}
            <article className="group flex flex-col items-center rounded-2xl border border-slate-200 bg-white px-7 py-9 text-center shadow-sm transition duration-300 hover:-translate-y-1 hover:border-purple-200 hover:shadow-xl hover:shadow-purple-100/60">

              <div className="flex h-24 w-24 items-center justify-center rounded-2xl bg-purple-50 transition duration-300 group-hover:bg-purple-100">
                <img
                  src="/coin.gif"
                  width={68}
                  height={68}
                  alt="Coin illustration"
                  className="h-16 w-16 object-contain"
                />
              </div>

              <h3 className="mt-7 text-lg font-bold text-slate-900">
                Receive Support
              </h3>

              <p className="mt-3 max-w-xs text-sm leading-7 text-slate-500">
                Give your audience an opportunity to support your creative
                journey and the work you share.
              </p>

            </article>


            {/* Card 3 */}
            <article className="group flex flex-col items-center rounded-2xl border border-slate-200 bg-white px-7 py-9 text-center shadow-sm transition duration-300 hover:-translate-y-1 hover:border-purple-200 hover:shadow-xl hover:shadow-purple-100/60">

              <div className="flex h-24 w-24 items-center justify-center rounded-2xl bg-purple-50 transition duration-300 group-hover:bg-purple-100">
                <img
                  src="/group.gif"
                  width={68}
                  height={68}
                  alt="Community illustration"
                  className="h-16 w-16 object-contain"
                />
              </div>

              <h3 className="mt-7 text-lg font-bold text-slate-900">
                Grow Together
              </h3>

              <p className="mt-3 max-w-xs text-sm leading-7 text-slate-500">
                Stay connected with your audience and keep moving forward
                with the encouragement of your supporters.
              </p>

            </article>

          </div>
        </div>
      </section>


      {/* About / Video Section */}
      <section className="border-t border-slate-100 bg-slate-50 px-5 py-20 sm:px-8 sm:py-24">

        <div className="mx-auto max-w-5xl">

          <div className="mb-10 text-center">
            <span className="text-sm font-semibold uppercase tracking-[0.2em] text-purple-600">
              Discover Fanora
            </span>

            <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
              Learn more about us
            </h2>

            <p className="mx-auto mt-4 max-w-xl text-base leading-7 text-slate-500">
              Discover how creators and supporters can come together
              through Fanora.
            </p>
          </div>

          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white p-2 shadow-xl shadow-slate-200/60 sm:p-3">

            <div className="aspect-video w-full overflow-hidden rounded-xl bg-slate-200">
              <iframe
                className="h-full w-full"
                src="https://www.youtube.com/embed/PaF7QuGhLp0?si=BYiDMqD5D-ZrUSYo"
                title="Learn more about Fanora"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            </div>

          </div>

        </div>
      </section>

    </main>
  );
}