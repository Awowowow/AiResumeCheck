import React from "react";
import { Briefcase } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-400 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center">
                <Briefcase className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold text-white">CareerAI</span>
            </div>
            <p className="text-sm">
              AI-powered career platform helping professionals find their dream jobs.
            </p>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Product</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-white transition cursor-pointer">Features</a></li>
              <li><a href="#" className="hover:text-white transition cursor-pointer">Pricing</a></li>
              <li><a href="#" className="hover:text-white transition cursor-pointer">API</a></li>
              <li><a href="#" className="hover:text-white transition cursor-pointer">Enterprise</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Company</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-white transition cursor-pointer">About Us</a></li>
              <li><a href="#" className="hover:text-white transition cursor-pointer">Careers</a></li>
              <li><a href="#" className="hover:text-white transition cursor-pointer">Blog</a></li>
              <li><a href="#" className="hover:text-white transition cursor-pointer">Contact</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Legal</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-white transition cursor-pointer">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-white transition cursor-pointer">Terms of Service</a></li>
              <li><a href="#" className="hover:text-white transition cursor-pointer">Cookie Policy</a></li>
              <li><a href="#" className="hover:text-white transition cursor-pointer">Security</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 text-center text-sm">
          <p>&copy; 2025 CareerAI. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;