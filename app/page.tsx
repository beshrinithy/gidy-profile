"use client";

import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
      <h1 className="text-4xl font-bold mb-4">Welcome to Gidy</h1>

      <p className="mb-6 text-gray-600">
        Click below to view your profile
      </p>

      <button
        onClick={() => router.push("/profile")}
        className="bg-blue-600 text-white px-6 py-3 rounded-lg"
      >
        Login
      </button>
    </div>
  );
}