"use client";

import Link from "next/link";
import { useState } from "react";

export default function LandingPage() {
  const [searchTab, setSearchTab] = useState("Sell");
  const [keyword, setKeyword] = useState("");
  const [location, setLocation] = useState("");

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation Bar - Matching Image 2 */}
      <nav className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <div className="flex items-center">
              <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center mr-3">
                <div className="w-6 h-6 bg-blue-400 rounded-full flex items-center justify-center">
                  <div className="w-2 h-2 bg-blue-200 rounded-full"></div>
                </div>
              </div>
              <div className="text-left">
                <span className="text-xl font-bold text-gray-800 uppercase">logoipsum</span>
                <span className="text-sm text-gray-600 block ml-1">.com</span>
              </div>
            </div>

            {/* Navigation Links - Centered */}
            <div className="hidden md:flex items-center space-x-12">
              <a href="#" className="text-gray-800 font-semibold uppercase hover:text-blue-600 transition-colors">HOME</a>
              <a href="#" className="text-gray-800 font-semibold uppercase hover:text-blue-600 transition-colors">PROPERTIES</a>
              <a href="#" className="text-gray-800 font-semibold uppercase hover:text-blue-600 transition-colors">BLOG</a>
              <a href="#" className="text-gray-800 font-semibold uppercase hover:text-blue-600 transition-colors">AGENTS</a>
            </div>

            {/* Login Button */}
            <Link 
              href="/signin" 
              className="border-2 border-blue-500 text-blue-500 px-8 py-3 rounded-lg font-semibold uppercase hover:bg-blue-500 hover:text-white transition-all"
            >
              LOG IN
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section with Background Image */}
      <section className="relative py-20 lg:py-32">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <div 
            className="w-full h-full bg-cover bg-center bg-no-repeat opacity-10"
            style={{
              backgroundImage: "url('https://images.unsplash.com/photo-1560518883-ce09059eeffa?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80')"
            }}
          />
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Side - Text Content */}
            <div className="space-y-8">
              <h1 className="text-5xl lg:text-6xl font-bold text-gray-800 leading-tight">
                Easy way to find a perfect property
              </h1>
              <p className="text-xl text-gray-600 leading-relaxed">
                We provide a complete service for the sale, purchase or rental of real estate.
              </p>
            </div>

            {/* Right Side - Property Images */}
            <div className="relative">
              <div className="grid grid-cols-3 gap-4">
                {/* Left Image - Modern White Villa */}
                <div className="relative transform hover:rotate-0 transition-transform duration-300 mt-30">                  
                  <div className="w-85 h-45 rounded-2xl shadow-lg overflow-hidden">
                    <img 
                      src="https://images.unsplash.com/photo-1613490493576-7fde63acd811?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                      alt="Modern White Villa"
                      className="w-full h-full object-cover border-8 border-gray-200 rounded-2xl"
                    />
                  </div>
                </div>
                {/* Top Image - Cozy Wooden House */}
                <div className="relation transform hover:rotate-0 transition-transform duration-300">
                  <div className="w-80 h-50 rounded-2xl shadow-lg overflow-hidden">
                    <img 
                      src="https://images.unsplash.com/photo-1564013799919-ab600027ffc6?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                      alt="Cozy Wooden House"
                      className="w-full h-full border-8 border-gray-200 rounded-2xl"
                    />
                  </div>
                </div>

                {/* Rights Image - Contemporary House */}
                <div className="relation transform hover:rotate-0 transition-transform duration-300 mt-16">
                  <div className="w-60 h-65 rounded-2xl shadow-lg overflow-hidden float-right">
                    <img 
                      src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                      alt="Contemporary House"
                      className="w-full h-full border-8 border-gray-200 rounded-2xl object-cover"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Search Bar Component */}
      <section className="py-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl shadow-2xl p-6 border border-gray-100">
            <div className="flex flex-col lg:flex-row items-center space-y-4 lg:space-y-0 lg:space-x-6">
              {/* Search Tabs */}
              <div className="flex bg-gray-100 rounded-lg p-1">
                <button
                  onClick={() => setSearchTab("Sell")}
                  className={`px-6 py-3 rounded-lg font-semibold transition-all ${
                    searchTab === "Sell" 
                      ? "bg-blue-500 text-white shadow-md" 
                      : "text-gray-600 hover:text-gray-800"
                  }`}
                >
                  Sell
                </button>
                <button
                  onClick={() => setSearchTab("Buy")}
                  className={`px-6 py-3 rounded-lg font-semibold transition-all ${
                    searchTab === "Buy" 
                      ? "bg-blue-500 text-white shadow-md" 
                      : "text-gray-600 hover:text-gray-800"
                  }`}
                >
                  Buy
                </button>
                <button
                  onClick={() => setSearchTab("Rent")}
                  className={`px-6 py-3 rounded-lg font-semibold transition-all ${
                    searchTab === "Rent" 
                      ? "bg-blue-500 text-white shadow-md" 
                      : "text-gray-600 hover:text-gray-800"
                  }`}
                >
                  Rent
                </button>
              </div>

              {/* Search Inputs */}
              <div className="flex-1 flex items-center space-x-4">
                <div className="flex-1">
                  <input
                    type="text"
                    placeholder="Enter keyword here ..."
                    value={keyword}
                    onChange={(e) => setKeyword(e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  />
                </div>
                
                <div className="w-px h-8 bg-gray-300"></div>
                
                <div className="flex-1">
                  <div className="relative">
                    <select
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none"
                    >
                      <option value="">Select Location</option>
                      <option value="new-york">New York</option>
                      <option value="los-angeles">Los Angeles</option>
                      <option value="chicago">Chicago</option>
                      <option value="miami">Miami</option>
                    </select>
                    <div className="absolute right-3 top-1/2 transform -translate-y-1/2 pointer-events-none">
                      <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>

              {/* Search Button */}
              <button className="bg-blue-500 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-600 transition-all flex items-center space-x-2 shadow-lg">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.207A1 1 0 013 6.5V4z" />
                </svg>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                <span>Search</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* City Landscape Illustration */}
      <section className="relative py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative h-96 bg-gradient-to-b from-blue-50 to-blue-100 rounded-3xl overflow-hidden">
            {/* Road */}
            <div className="absolute bottom-0 left-0 right-0 h-16 bg-gray-700">
              {/* Cars */}
              <div className="absolute bottom-2 left-10 w-8 h-4 bg-yellow-400 rounded-full"></div>
              <div className="absolute bottom-2 left-24 w-8 h-4 bg-red-400 rounded-full"></div>
              <div className="absolute bottom-2 left-40 w-8 h-4 bg-amber-400 rounded-full"></div>
              <div className="absolute bottom-2 left-56 w-8 h-4 bg-blue-400 rounded-full"></div>
              <div className="absolute bottom-2 left-72 w-8 h-4 bg-purple-400 rounded-full"></div>
              <div className="absolute bottom-2 left-88 w-8 h-4 bg-white rounded-full"></div>
            </div>

            {/* City Buildings */}
            <div className="absolute bottom-16 left-0 right-0 flex items-end space-x-2">
              <div className="w-16 h-32 bg-blue-600 rounded-t-lg"></div>
              <div className="w-20 h-40 bg-gray-600 rounded-t-lg"></div>
              <div className="w-12 h-24 bg-blue-500 rounded-t-lg"></div>
              <div className="w-24 h-36 bg-gray-500 rounded-t-lg"></div>
              <div className="w-16 h-28 bg-blue-400 rounded-t-lg"></div>
            </div>

            {/* Train */}
            <div className="absolute bottom-20 left-32 w-24 h-8 bg-gray-800 rounded-lg">
              <div className="w-6 h-6 bg-gray-600 rounded-full absolute -bottom-1 left-2"></div>
              <div className="w-6 h-6 bg-gray-600 rounded-full absolute -bottom-1 right-2"></div>
            </div>

            {/* Houses and Trees */}
            <div className="absolute bottom-16 right-0 flex items-end space-x-4">
              <div className="w-12 h-20 bg-amber-600 rounded-t-lg"></div>
              <div className="w-8 h-6 bg-green-600 rounded-full"></div>
              <div className="w-10 h-16 bg-amber-500 rounded-t-lg"></div>
              <div className="w-6 h-4 bg-green-500 rounded-full"></div>
            </div>

            {/* Wind Turbines */}
            <div className="absolute bottom-20 right-20 flex space-x-8">
              <div className="w-2 h-16 bg-gray-400">
                <div className="w-8 h-2 bg-gray-300 absolute top-2 -left-3"></div>
              </div>
              <div className="w-2 h-12 bg-gray-400">
                <div className="w-6 h-2 bg-gray-300 absolute top-2 -left-2"></div>
              </div>
            </div>

            {/* Mountains */}
            <div className="absolute bottom-16 right-0">
              <div className="w-32 h-24 bg-gradient-to-t from-gray-400 to-gray-300 rounded-t-full"></div>
              <div className="w-24 h-16 bg-gradient-to-t from-gray-300 to-gray-200 rounded-t-full absolute -right-8 bottom-0"></div>
              <div className="w-20 h-12 bg-white rounded-t-full absolute -right-4 bottom-0"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Additional Content Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">
              Why Choose Our Platform?
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              We make finding your perfect property simple, secure, and enjoyable.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Verified Properties</h3>
              <p className="text-gray-600">All properties are verified by our team of experts</p>
            </div>

            <div className="text-center p-6">
              <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">24/7 Support</h3>
              <p className="text-gray-600">Round-the-clock customer support for all your needs</p>
            </div>

            <div className="text-center p-6">
              <div className="w-16 h-16 bg-purple-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Secure Transactions</h3>
              <p className="text-gray-600">Bank-level security for all your property transactions</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center mb-4">
                <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center mr-2">
                  <div className="w-5 h-5 bg-blue-400 rounded-full flex items-center justify-center">
                    <div className="w-1.5 h-1.5 bg-blue-200 rounded-full"></div>
                  </div>
                </div>
                <span className="text-lg font-bold">logoipsum.com</span>
              </div>
              <p className="text-gray-400">
                Your trusted partner in finding the perfect property.
              </p>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold mb-4">Properties</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Buy</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Sell</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Rent</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">About</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Blog</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold mb-4">Support</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Help Center</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 logoipsum.com. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
