import {  useNavigate } from "react-router-dom";

export default function Dashboard() {

    const navigate = useNavigate(); 

const handleLogout=()=>{
  navigate('/')
};


  return (
    <div className="min-h-screen flex bg-gradient-to-br from-orange-50 to-gray-100 text-gray-800">

      {/* Sidebar */}
      <aside className="w-64 bg-white/80 backdrop-blur-lg shadow-xl px-6 py-8 hidden md:flex flex-col">
        <h2 className="text-3xl font-extrabold text-orange-500 mb-12 tracking-wide">
          Timora
        </h2>

        <nav className="space-y-6 flex-1">
          {[
            "Trending Books",
            "Recently Added",
            "Best Sellers",
            "Categories",
          ].map((item) => (
            <a
              key={item}
              href={`#${item.split(" ")[0].toLowerCase()}`}
              className="block font-semibold text-gray-700 hover:text-orange-500 hover:translate-x-2 transition-all duration-300"
            >
              {item}
            </a>
          ))}
        </nav>

        <button
          onClick={handleLogout}
          className="font-semibold text-red-600 hover:text-red-700 transition mt-6"
        >
          Logout
        </button>
      </aside>

      {/* Main Content */}
      <main className="flex-1 px-6 py-8 overflow-y-auto">

        {/* Header */}
        <header className="flex flex-col md:flex-row md:items-center md:justify-between mb-10 gap-4">
          <h1 className="text-3xl font-bold">
            Welcome Back 👋
          </h1>

          <input
            type="text"
            placeholder="Search books..."
            className="px-4 py-2 rounded-full border focus:ring-2 focus:ring-orange-400 outline-none w-full md:w-72 shadow-sm"
          />
        </header>

        {/* Section Component */}
        {[
          {
            id: "trending",
            title: "🔥 Trending",
            books: [
              ["book1.jpg", "The Silent Patient", "Alex Michaelides", "$12.99"],
              ["book2.jpg", "Atomic Habits", "James Clear", "$14.49"],
              ["book3.jpg", "The Alchemist", "Paulo Coelho", "$9.99"],
              ["book4.jpg", "Where The Crawdads Sing", "Delia Owens", "$15.99"],
            ],
          },
          {
            id: "recent",
            title: "🆕 Recently Added",
            books: [
              ["book5.jpg", "Project Hail Mary", "Andy Weir", "$16.50"],
              ["book6.jpg", "Klara and the Sun", "Kazuo Ishiguro", "$11.99"],
              ["book7.jpg", "The Midnight Library", "Matt Haig", "$13.50"],
              ["book8.jpg", "The Four Winds", "Kristin Hannah", "$14.99"],
            ],
          },
          {
            id: "bestsellers",
            title: "⭐ Best Sellers",
            books: [
              ["book9.jpg", "It Ends with Us", "Colleen Hoover", "$17.99"],
              ["book10.jpg", "The Song of Achilles", "Madeline Miller", "$12.99"],
              ["book11.jpg", "Becoming", "Michelle Obama", "$19.99"],
              ["book12.jpg", "The Guest List", "Lucy Foley", "$13.99"],
            ],
          },
        ].map((section) => (
          <section key={section.id} id={section.id} className="mb-14">
            <h2 className="text-2xl font-bold text-orange-600 mb-6">
              {section.title}
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {section.books.map(([img, title, author, price]) => (
                <div
                  key={title}
                  className="bg-white/80 backdrop-blur rounded-xl shadow-md hover:shadow-xl hover:-translate-y-2 transition-all duration-300 p-4"
                >
                  <img
                    src={`/images/${img}`}
                    alt={title}
                    className="h-52 w-full object-cover rounded-lg mb-4"
                  />
                  <h3 className="font-bold text-lg">{title}</h3>
                  <p className="text-sm text-gray-500">{author}</p>
                  <p className="text-orange-600 font-semibold mt-2">
                    {price}
                  </p>
                </div>
              ))}
            </div>
          </section>
        ))}
      </main>
    </div>
  );
}
