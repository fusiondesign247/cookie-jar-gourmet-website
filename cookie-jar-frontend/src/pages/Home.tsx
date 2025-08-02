import { Link } from 'react-router-dom'
import { ShoppingCart, Truck, Calendar } from 'lucide-react'
import cookieStackImage from '../assets/images/cookie-stack.jpg'

export function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-amber-50 to-orange-50 py-20 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <img 
            src={cookieStackImage} 
            alt="Delicious cookie stack" 
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="text-center lg:text-left">
              <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
                Welcome to The Cookie Jar Gourmet
              </h1>
              <p className="text-xl md:text-2xl text-gray-700 mb-4">
                Where Every Bite Feels Like Home
              </p>
              <p className="text-lg text-gray-600 mb-8">
                At The Cookie Jar Gourmet, we believe cookies should be more than sweet—they should be unforgettable. 
                Baked fresh in Atlanta with bold flavors, our gourmet cookies are crafted to stir nostalgia, 
                spark joy, and leave you reaching for just one more.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Link 
                  to="/shop" 
                  className="bg-amber-600 text-white px-8 py-3 rounded-lg text-lg font-semibold hover:bg-amber-700 transition-colors"
                >
                  Shop Now
                </Link>
                <Link 
                  to="/catering" 
                  className="bg-white text-amber-600 border-2 border-amber-600 px-8 py-3 rounded-lg text-lg font-semibold hover:bg-amber-50 transition-colors"
                >
                  Book Catering
                </Link>
                <Link 
                  to="/products" 
                  className="bg-gray-800 text-white px-8 py-3 rounded-lg text-lg font-semibold hover:bg-gray-900 transition-colors"
                >
                  View Menu
                </Link>
              </div>
            </div>
            <div className="hidden lg:block">
              <img 
                src={cookieStackImage} 
                alt="Stack of gourmet cookies" 
                className="w-full h-auto rounded-2xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-amber-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Truck className="text-amber-600" size={32} />
              </div>
              <h3 className="text-xl font-semibold mb-2">Nationwide Shipping</h3>
              <p className="text-gray-600">Fresh cookies delivered to your door anywhere in the US</p>
            </div>
            <div className="text-center">
              <div className="bg-amber-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <ShoppingCart className="text-amber-600" size={32} />
              </div>
              <h3 className="text-xl font-semibold mb-2">Retail & Pop-ups</h3>
              <p className="text-gray-600">Find us at events and retail locations near you</p>
            </div>
            <div className="text-center">
              <div className="bg-amber-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Calendar className="text-amber-600" size={32} />
              </div>
              <h3 className="text-xl font-semibold mb-2">Catering & Events</h3>
              <p className="text-gray-600">Perfect for weddings, corporate events, and fundraising</p>
            </div>
          </div>
        </div>
      </section>

      {/* Popular Products Preview */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12">Our Signature Flavors</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { name: "Chocolate Covered Cherry", emoji: "🍒" },
              { name: "Banana Peanut Butter", emoji: "🍌" },
              { name: "Peach Cobbler", emoji: "🍑" },
              { name: "Red Velvet", emoji: "❤️" }
            ].map((cookie) => (
              <div key={cookie.name} className="bg-white rounded-lg p-6 text-center shadow-md hover:shadow-lg transition-shadow">
                <div className="text-4xl mb-3">{cookie.emoji}</div>
                <h3 className="font-semibold text-lg mb-2">{cookie.name}</h3>
                <p className="text-gray-600 text-sm">Handcrafted with love</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link 
              to="/products" 
              className="bg-amber-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-amber-700 transition-colors"
            >
              See All 13 Flavors
            </Link>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-amber-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Indulge?</h2>
          <p className="text-xl mb-8">
            Dive in. Savor the moment. Welcome to your new favorite indulgence.
          </p>
          <Link 
            to="/shop" 
            className="bg-white text-amber-600 px-8 py-3 rounded-lg text-lg font-semibold hover:bg-gray-100 transition-colors"
          >
            Order Now
          </Link>
        </div>
      </section>
    </div>
  )
}
