"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function NoPage() {
  const [answer, setAnswer] = useState("");
  const router = useRouter();

  const handleYes = () => {
    setAnswer("Yay! ❤️ You finally said YES!");
  };

  const handleNo = () => {
    router.push("/no2"); // Second No page
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-pink-100 p-6">
      <h1 className="text-3xl font-bold mb-6 text-red-600 text-center">
        How about some choclates if you say yes????
      </h1>

      {/* Bear Image */}
      <img
        src="https://images.unsplash.com/photo-1760158490392-b97ccf0c9e14?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8Y3V0ZSUyMGNoYXJhY3RlcnxlbnwwfHwwfHx8MA%3D%3D"
        alt="Cute bear pleading"
        className="w-64 h-64 rounded-xl shadow-lg mb-6"
      />

      <div className="flex gap-6">
        <button
          onClick={handleYes}
          className="bg-red-500 text-white px-6 py-3 rounded-full hover:bg-red-600 transition transform hover:scale-110"
        >
          Yes
        </button>
        <button
          onClick={handleNo}
          className="bg-gray-300 text-gray-800 px-6 py-3 rounded-full hover:bg-gray-400 transition transform hover:scale-110"
        >
          No 
        </button>
      </div>

      {answer && (
        <p className="mt-6 text-2xl font-semibold text-pink-700 text-center">
          {answer}
        </p>
      )}
    </div>
  );
}
