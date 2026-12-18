export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-6 py-16">
      <div className="w-full max-w-2xl text-center">
        <h1 className="text-5xl sm:text-6xl font-semibold tracking-tight text-white">
          AI Services
        </h1>
        <p className="mt-6 text-2xl text-zinc-400">Coming Soon</p>
        <p className="mt-4 text-lg text-zinc-500">
          Tools and services powered by AI.
        </p>
        <a
          href="https://patrickseeman.com"
          className="mt-12 inline-flex items-center text-sm font-medium text-zinc-300 hover:text-white transition-colors"
        >
          <svg
            className="mr-1.5 h-4 w-4"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M15 19l-7-7 7-7"
            />
          </svg>
          Back to patrickseeman.com
        </a>
      </div>
    </main>
  );
}
