import { Link } from "react-router-dom";
export default function Hero() {
  return (
    <section className="w-full min-h-screen flex flex-col items-center justify-center px-6 py-16 
                        bg-cover bg-center relative"
      style={{ backgroundImage: "url('https://t3.ftcdn.net/jpg/09/17/48/84/240_F_917488467_WETs37DMEpMeeaGuXKHg4ei925SLlnlI.jpg')" }} /* Replace with your own hero bg */>

      {/* Overlay for darker contrast */}
      <div className="absolute inset-0 bg-black/40"></div>

      {/* Content Container */}
      <div className="relative z-10 text-center max-w-4xl">

        {/* Project Name / Logo */}
        <h1 className="font-['Playfair_Display'] text-7xl md:text-9xl font-extrabold 
                       text-white drop-shadow-2xl">
          Timora
        </h1>

        {/* Tagline */}
        <p className="mt-4 text-2xl md:text-3xl text-gray-100 font-semibold italic tracking-wide">
          Your Next Story, Just a Click Away
        </p>

        {/* Sub-Subtitle */}
        <p className="mt-2 text-lg md:text-xl text-gray-200">
          Discover Worlds, One Page At A Time
        </p>

        {/* CTA Buttons */}

        {/* <div className="mt-8 flex justify-center gap-6">
          <Link to="/login">
            <button className="px-8 py-3 bg-yellow-400 text-gray-900 font-semibold rounded-full
                             hover:bg-yellow-500 transform hover:scale-105 transition">
              Discover Reads
            </button>
          </Link> */}


      </div>
    </section>
  );
}
