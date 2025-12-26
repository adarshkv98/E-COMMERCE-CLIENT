export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-6 text-center">
      <p className="text-orange-500 font-bold text-lg">
        Timora
      </p>
      <p className="mt-1 text-gray-400 text-sm">
        Your Next Story, Just a Click Away
      </p>
      <p className="mt-2 text-gray-500 text-xs">
        &copy; {new Date().getFullYear()} Timora. All rights reserved.
      </p>
    </footer>
  );
}
