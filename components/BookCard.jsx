function BookCard({ image, title, author, price }) {
  return (
    <div className="bg-white shadow-lg rounded-lg overflow-hidden hover:shadow-xl transition">
      <img src={image} alt={title} className="w-full h-56 object-cover" />

      <div className="p-4">
        <h3 className="text-lg font-semibold text-gray-800">{title}</h3>
        <p className="text-gray-600 mt-1">{author}</p>
        <p className="text-orange-500 font-bold mt-2">{price}</p>
        <button className="mt-3 w-full px-3 py-2 bg-orange-500 text-white rounded hover:bg-orange-600 transition">
          View Details
        </button>
      </div>
    </div>
  );
}
