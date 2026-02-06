import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 mt-20">
      {/* Top Section */}
      <div className="max-w-7xl mx-auto px-6 py-14 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10">
        
        {/* Brand */}
        <div>
          <h2 className="logo text-2xl font-bold text-white">Zopit</h2>
          <p className="text-sm mt-4 leading-relaxed">
            Zopit is your one-stop destination for quality products,
            unbeatable prices, and fast delivery.
          </p>
        </div>

        {/* Shop */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">
            Shop
          </h3>
          <ul className="space-y-2 text-sm">
            <li><a href="/" className="hover:text-white">All Products</a></li>
            <li><a href="/" className="hover:text-white">New Arrivals</a></li>
            <li><a href="/" className="hover:text-white">Best Sellers</a></li>
            <li><a href="/" className="hover:text-white">Offers</a></li>
          </ul>
        </div>

        {/* Customer Support */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">
            Customer Support
          </h3>
          <ul className="space-y-2 text-sm">
            <li><a href="/" className="hover:text-white">Contact Us</a></li>
            <li><a href="/" className="hover:text-white">FAQs</a></li>
            <li><a href="/" className="hover:text-white">Shipping & Delivery</a></li>
            <li><a href="/" className="hover:text-white">Returns</a></li>
          </ul>
        </div>

        {/* Policies */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">
            Policies
          </h3>
          <ul className="space-y-2 text-sm">
            <li><a href="/" className="hover:text-white">Privacy Policy</a></li>
            <li><a href="/" className="hover:text-white">Terms & Conditions</a></li>
            <li><a href="/" className="hover:text-white">Refund Policy</a></li>
          </ul>
        </div>
      </div>

      {/* Divider */}
      <div className="border-t border-gray-700"></div>

      {/* Bottom Bar */}
      <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-sm text-gray-400">
          © {new Date().getFullYear()} Zopit. All rights reserved.
        </p>

        {/* Social Icons */}
        <div className="flex space-x-4">
          <a href="/" className="p-2 rounded-full bg-gray-800 hover:bg-gray-700">
            <FaFacebookF />
          </a>
          <a href="/" className="p-2 rounded-full bg-gray-800 hover:bg-gray-700">
            <FaTwitter />
          </a>
          <a href="/" className="p-2 rounded-full bg-gray-800 hover:bg-gray-700">
            <FaInstagram />
          </a>
          <a href="/" className="p-2 rounded-full bg-gray-800 hover:bg-gray-700">
            <FaLinkedinIn />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
