import { Link } from 'react-router-dom'
import { ShoppingCart, Menu, X } from 'lucide-react'
import { useState } from 'react'
import logo from '../assets/logo.png'

export function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <nav className="bg-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center">
            <img src={logo} alt="The Cookie Jar Gourmet" className="h-12 w-auto" />
          </Link>

          <div className="hidden md:flex items-center space-x-8">
            <Link to="/" className="text-gray-700 hover:text-amber-600 font-medium">
              Home
            </Link>
            <Link to="/about" className="text-gray-700 hover:text-amber-600 font-medium">
              About
            </Link>
            <Link to="/products" className="text-gray-700 hover:text-amber-600 font-medium">
              Products
            </Link>
            <Link to="/shop" className="text-gray-700 hover:text-amber-600 font-medium">
              Shop
            </Link>
            <Link to="/catering" className="text-gray-700 hover:text-amber-600 font-medium">
              Catering
            </Link>
            <button className="bg-amber-600 text-white px-4 py-2 rounded-lg hover:bg-amber-700 flex items-center gap-2">
              <ShoppingCart size={20} />
              Cart
            </button>
          </div>

          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-700 hover:text-amber-600"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {isMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white border-t">
              <Link
                to="/"
                className="block px-3 py-2 text-gray-700 hover:text-amber-600 font-medium"
                onClick={() => setIsMenuOpen(false)}
              >
                Home
              </Link>
              <Link
                to="/about"
                className="block px-3 py-2 text-gray-700 hover:text-amber-600 font-medium"
                onClick={() => setIsMenuOpen(false)}
              >
                About
              </Link>
              <Link
                to="/products"
                className="block px-3 py-2 text-gray-700 hover:text-amber-600 font-medium"
                onClick={() => setIsMenuOpen(false)}
              >
                Products
              </Link>
              <Link
                to="/shop"
                className="block px-3 py-2 text-gray-700 hover:text-amber-600 font-medium"
                onClick={() => setIsMenuOpen(false)}
              >
                Shop
              </Link>
              <Link
                to="/catering"
                className="block px-3 py-2 text-gray-700 hover:text-amber-600 font-medium"
                onClick={() => setIsMenuOpen(false)}
              >
                Catering
              </Link>
              <button className="w-full text-left bg-amber-600 text-white px-3 py-2 rounded-lg hover:bg-amber-700 flex items-center gap-2">
                <ShoppingCart size={20} />
                Cart
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
