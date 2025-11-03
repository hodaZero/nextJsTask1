"use client";
import { useRouter } from "next/navigation";

export default function NotFoundPage() {
  const router = useRouter();

  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gray-50 text-center space-y-6">
      <h1 className="text-6xl font-bold text-red-700">404</h1>
      <p className="text-xl text-gray-700">Page Not Found</p>
      <button
        onClick={() => router.push("/")}
        className="px-6 py-3 bg-red-600 text-white rounded-lg hover:bg-blue-700 transition"
      >
        Go Back Home
      </button>
    </div>
  );
}
