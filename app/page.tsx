export default function Home() {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-red-100 to-red-50 text-center">
      <div className="bg-white shadow-2xl rounded-3xl p-14 max-w-3xl mx-auto space-y-8">
        <h1 className="text-5xl font-extrabold text-red-700">
          Welcome to My Next.js App
        </h1>

        <p className="text-gray-700 text-lg leading-relaxed">
          Explore beautifully designed pages built with{" "}
          <span className="font-semibold text-red-600">Next.js</span> and{" "}
          <span className="italic">Tailwind CSS</span>.  
          <br />
          Build fast, modern, and responsive web experiences effortlessly!
        </p>

        <button className="mt-6 px-8 py-3 bg-black text-white rounded-xl hover:bg-red-700 transition duration-300 font-semibold text-lg shadow-md">
          Get Started
        </button>
      </div>
    </main>
  );
}
