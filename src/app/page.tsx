// src/app/page.tsx
export default function Home() {
  return (
    <main className="bg-gray-900 text-white min-h-screen flex flex-col items-center justify-center text-center">
      <h1 className="text-6xl font-extrabold text-cyan-400">NextGen IT Solutions</h1>
      <p className="mt-4 max-w-lg text-gray-400">
        Empowering businesses with cloud solutions, software development, and AI-driven technology.
      </p>
      <a href="/services" className="mt-6 px-6 py-3 bg-cyan-500 text-black rounded-lg hover:bg-cyan-600">
        Explore Services
      </a>
    </main>
  );
}
