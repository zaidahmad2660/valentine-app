"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function HomePage() {
  const [answer, setAnswer] = useState("");
  const router = useRouter();

  const handleYes = () => {
    setAnswer("YOU JUST MADE ME THE HAPPIEST PERSON ALIVE 😭❤️");
  };

  const handleNo = () => {
    router.push("/no");
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-r from-pink-200 via-rose-200 to-red-200 p-6 text-center">
      
      {/* Floating Hearts */}
      <div className="absolute top-10 left-10 text-4xl animate-bounce">❤️</div>
      <div className="absolute bottom-20 right-10 text-4xl animate-pulse">💖</div>
      <div className="absolute top-1/3 right-20 text-3xl animate-bounce">💕</div>

      <h1 className="text-5xl font-extrabold text-red-600 mb-6">
        Hey Beautiful… 💘
      </h1>

      <p className="text-xl text-gray-700 max-w-xl mb-8">
        Since the moment I met you, my heart has been doing 
        <span className="font-bold text-red-500"> dhak dhak 💓</span> nonstop...
        <br /><br />
        So I have just one very important question for you...
      </p>

      <h2 className="text-4xl font-bold text-pink-700 mb-8 animate-pulse">
        Will you be my Valentine? 
      </h2>

      <div className="flex gap-8">
        <button
          onClick={handleYes}
          className="bg-red-500 text-white px-8 py-4 rounded-full text-xl font-semibold hover:bg-red-600 transition transform hover:scale-125 shadow-lg"
        >
          YESSSS ❤️
        </button>

        <button
          onClick={handleNo}
          className="bg-white text-gray-700 px-8 py-4 rounded-full text-xl font-semibold hover:bg-gray-200 transition transform hover:scale-110 shadow-lg"
        >
          No 🙈
        </button>
      </div>

      {answer && (
        <p className="mt-10 text-3xl font-bold text-red-700 animate-bounce">
          {answer}
        </p>
      )}
    </div>
  );
}
