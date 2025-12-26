import React from "react";

export default function AboutUs() {
  const steps = ["Enjoy Reading!", "Wait for Delivery", "Pay for the Order"];
  return (
    <section className="min-h-screen bg-gradient-to-br from-gray-100 via-white to-gray-300 px-8 py-20 flex flex-col items-center relative overflow-hidden">

      {/* Floating Background Shape */}
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-gradient-to-tr from-red-400 to-yellow-300 rounded-full opacity-20 blur-3xl animate-rotate-slow pointer-events-none"></div>

      {/* Steps */}
      <div className="flex justify-center gap-16 mb-14">
        {steps.map((step, i) => (
          <span
            key={i}
            className="text-red-600 font-bold text-lg cursor-pointer select-none 
                       transition duration-300 transform hover:text-yellow-500 hover:scale-110 hover:shadow-md hover:-translate-y-1"
          >
            {step}
          </span>
        ))}
      </div>

      {/* Glassmorphism Card */}
      <div className="relative max-w-5xl w-full bg-white/60 backdrop-blur-md rounded-3xl border border-white/30
                      shadow-lg shadow-red-200/50 p-14 space-y-8 animate-fadeIn">

        {/* Animated Gradient Heading */}
        <h1 className="text-6xl font-extrabold text-center bg-gradient-to-r from-red-600 via-yellow-500 to-red-600
                       bg-clip-text text-transparent animate-textGradient">
          About Us
        </h1>

        {/* Text Content with staggered fade-in */}
        <div className="text-gray-800 max-w-3xl mx-auto space-y-6">
          {[
            "Dear readers,",
            "We offer a huge collection of books from diverse categories of Fiction, Non-fiction, Biographies, History, Religion, Self-Help, etc. We also offer a collection of Investments and Management, Computers, Engineering, Medical, College and School text reference books.",
            "We strive for customer satisfaction by offering a user-friendly search engine, efficient payment options and seamless delivery systems. Apart from all this, we also provide great deals and discounts on our products.",
            "All the Publishers, Distributors and Authors around the country are welcome to partner with us and grow the Bookswagon family. We would like to thank our customers for shopping with us. You can write to us on our e-mail id to share any suggestions or feedback you might have regarding our website or services.",
          ].map((text, idx) => (
            <p
              key={idx}
              className="text-lg leading-relaxed opacity-0 animate-fadeInDelayed"
              style={{ animationDelay: `${idx * 0.5 + 1.5}s` }}
            >
              {text}
            </p>
          ))}
        </div>

        {/* Action Button */}
        <div className="text-center mt-12">
          <button
            className="px-12 py-4 bg-gradient-to-r from-red-600 via-yellow-500 to-red-600
                       text-white font-semibold rounded-full shadow-lg hover:shadow-2xl
                       transition duration-500 transform hover:-translate-y-1 hover:scale-105"
          >
            Explore Books
          </button>
        </div>
      </div>

      {/* Animated Illustration */}
      <div className="mt-20 w-full flex justify-center animate-bounce-slow">
        <img
          src="https://img.pikbest.com/origin/10/41/82/32HpIkbEsTPVS.png!bw700"
          alt="Global book delivery illustration"
          className="max-w-lg w-full object-contain"
        />
      </div>

      {/* Custom CSS Animations */}
      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fadeIn {
          animation: fadeIn 1.5s ease forwards;
        }
        .animate-fadeInDelayed {
          animation: fadeIn 1.2s ease forwards;
        }
        @keyframes bounceSlow {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-15px);
          }
        }
        .animate-bounce-slow {
          animation: bounceSlow 4s ease-in-out infinite;
        }
        @keyframes rotateSlow {
          0% {
            transform: rotate(0deg);
          }
          100% {
            transform: rotate(360deg);
          }
        }
        .animate-rotate-slow {
          animation: rotateSlow 60s linear infinite;
        }
        @keyframes textGradient {
          0%, 100% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
        }
        .animate-textGradient {
          background-size: 200% 200%;
          animation: textGradient 5s ease infinite;
        }
      `}</style>
    </section>
  );
}
