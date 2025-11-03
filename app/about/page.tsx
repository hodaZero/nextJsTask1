import Image from "next/image";

export default function AboutPage() {
  return (
<div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-red-100 to-red-50 p-10">
<div className="bg-white shadow-2xl rounded-3xl p-14 max-w-4xl text-center space-y-8">
        <Image
          src="/huda.jfif"
          alt="Hoda's photo"
          width={300}
          height={300}
          className="rounded-full mx-auto shadow-md border-4 border-red-200"
        />

        <h1 className="text-3xl font-extrabold text-red-700">About Me</h1>

        <p className="text-black-700 leading-relaxed">
          My name is <span className="font-semibold text-red-600">Hoda</span>,
          a passionate <span className="italic">Front-End Developer</span> who
          loves building <span className="font-semibold">cross-platform</span>{" "}
          applications with modern technologies.
        </p>

        <button className="mt-4 bg-red-600 text-white fw-bold px-5 py-2 rounded-xl hover:bg-black-700 transition duration-300">
          Contact Me
        </button>
      </div>
    </div>
  );
}
