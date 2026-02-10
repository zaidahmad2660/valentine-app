"use client";

export default function YesPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-r from-rose-200 via-pink-200 to-red-200 p-6 text-center">
      
      <h1 className="text-5xl font-extrabold text-red-600 mb-6 animate-bounce">
        so this means you finally said yes❤️
      </h1>

      {/* Cute Image from Unsplash */}
      <img
        src="https://plus.unsplash.com/premium_photo-1681488142153-9d3966f2d815?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTN8fHByb21pc2UlMjBkYXl8ZW58MHx8MHx8fDA%3D"
        alt="Cute love teddy"
        className="w-72 h-72 rounded-2xl shadow-2xl mb-8"
      />

      <p className="text-2xl text-gray-700 max-w-xl">
        On this Promise Day, I promise to always be there for you, support you through everything, and cherish every moment we share.💘  
        <br /><br />
        I promise to respect, support, and care for you, today and always.  
        <br /><br />
        I promise to listen, understand, and never take our moments together for granted.
         <br /><br />
         I promise to love you sincerely, respect your dreams, and walk with you through every step of life
               <br /><br />
       
      </p>

      <div className="mt-8 text-4xl animate-pulse">
        💖 💕 💘 💞 💓
      </div>
    </div>
  );
}
