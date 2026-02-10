"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function No2Page() {
  const [answer, setAnswer] = useState("");
  const router = useRouter();

  const handleYes = () => {
    setAnswer("Finally! ❤️ You said YES! I'm so happy!");

    // Redirect after 2 seconds
    setTimeout(() => {
      router.push("/yes");
    }, 2000);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-pink-200 p-6">
      <h1 className="text-3xl font-bold mb-6 text-red-600 text-center">
        You have got only one option---say yes and grab your choclates before i eat them
      </h1>

      <img
        src="https://plus.unsplash.com/premium_vector-1718370392212-cc9815e7e2c2?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDExNnx8fGVufDB8fHx8fA%3D%3D"
        alt="Cute bear pleading"
        className="w-64 h-64 rounded-xl shadow-lg mb-6"
      />

      <button
        onClick={handleYes}
        className="bg-red-500 text-white px-6 py-3 rounded-full hover:bg-red-600 transition transform hover:scale-110"
      >
        Yes ❤️
      </button>

      {answer && (
        <p className="mt-6 text-2xl font-semibold text-pink-700 text-center">
          {answer}
        </p>
      )}
    </div>
  );
}
