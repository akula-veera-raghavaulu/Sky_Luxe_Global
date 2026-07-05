export default function Footer() {
  return (
    <footer className="bg-black text-white border-t border-white/10 mt-20">

      <div className="max-w-6xl mx-auto px-6 py-16 grid md:grid-cols-3 gap-10">

        {/* Brand */}
        <div>
          <h2 className="text-2xl font-bold">Sky Luxe Global</h2>
          <p className="text-gray-400 mt-4">
            Luxury Aviation Media & Premium Brand Experiences
          </p>
        </div>

        {/* Links */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Quick Links</h3>

          <ul className="space-y-2 text-gray-400">
            <li className="hover:text-white cursor-pointer">Home</li>
            <li className="hover:text-white cursor-pointer">Services</li>
            <li className="hover:text-white cursor-pointer">Destinations</li>
            <li className="hover:text-white cursor-pointer">Contact</li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Contact</h3>

          <p className="text-gray-400">
            Email: info@skyluxeglobal.com
          </p>

          <p className="text-gray-400 mt-2">
            Worldwide Aviation Services
          </p>
        </div>

      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10 text-center py-6 text-gray-500 text-sm">
        © {new Date().getFullYear()} Sky Luxe Global. All rights reserved.
      </div>

    </footer>
  );
}