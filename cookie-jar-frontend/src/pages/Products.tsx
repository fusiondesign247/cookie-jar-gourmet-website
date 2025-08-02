import { useState, useEffect } from 'react'
import { ShoppingCart } from 'lucide-react'
import cookiesOnPlateImage from '../assets/images/cookies-on-plate.jpg'

interface Cookie {
  id: number
  name: string
  description: string
  price: number
  category: string
}

const cookieEmojis: { [key: string]: string } = {
  "Chocolate Covered Cherry": "🍒",
  "Banana Peanut Butter": "🍌",
  "Orange Cream": "🍊",
  "Strawberry": "🍓",
  "French Toast": "🍞",
  "Lemon": "🍋",
  "Pineapple Upside Down": "🍍",
  "Peach Cobbler": "🍑",
  "Apple Cinnamon Oatmeal": "🍎",
  "Pink Lemonade": "🍋",
  "Red Velvet": "❤️",
  "Carrot": "🥕",
  "Coconut": "🥥"
}

export function Products() {
  const [cookies, setCookies] = useState<Cookie[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchCookies = async () => {
      try {
        const response = await fetch(`${import.meta.env.VITE_API_URL}/api/cookies`)
        const data = await response.json()
        setCookies(data)
      } catch (error) {
        console.error('Error fetching cookies:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchCookies()
  }, [])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="text-4xl mb-4">🍪</div>
          <p className="text-lg text-gray-600">Loading our delicious flavors...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-amber-50 to-orange-50 py-20 overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img 
            src={cookiesOnPlateImage} 
            alt="Gourmet cookies on plate" 
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="text-center lg:text-left">
              <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
                Explore Our Flavor Vault
              </h1>
              <p className="text-xl text-gray-700 mb-8">
                We've reimagined classic comfort with daring new twists. Here are all of our signature cookies:
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <a 
                  href="/shop" 
                  className="bg-amber-600 text-white px-8 py-3 rounded-lg text-lg font-semibold hover:bg-amber-700 transition-colors"
                >
                  Order a Sampler Box
                </a>
                <a 
                  href="/shop" 
                  className="bg-white text-amber-600 border-2 border-amber-600 px-8 py-3 rounded-lg text-lg font-semibold hover:bg-amber-50 transition-colors"
                >
                  See Full Menu
                </a>
              </div>
            </div>
            <div className="hidden lg:block">
              <img 
                src={cookiesOnPlateImage} 
                alt="Beautifully plated gourmet cookies" 
                className="w-full h-auto rounded-2xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {cookies.map((cookie) => (
              <div key={cookie.id} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
                <div className="p-6">
                  <div className="text-center mb-4">
                    <div className="text-6xl mb-3">{cookieEmojis[cookie.name] || "🍪"}</div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{cookie.name}</h3>
                    <p className="text-gray-600 mb-4">{cookie.description}</p>
                    <div className="text-2xl font-bold text-amber-600 mb-4">
                      ${cookie.price.toFixed(2)}
                    </div>
                  </div>
                  <button className="w-full bg-amber-600 text-white py-3 px-4 rounded-lg font-semibold hover:bg-amber-700 transition-colors flex items-center justify-center gap-2">
                    <ShoppingCart size={20} />
                    Add to Box
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">Can't Decide?</h2>
          <p className="text-xl text-gray-600 mb-8">
            Try our Signature Sampler Box with a variety of our most popular flavors
          </p>
          <a 
            href="/shop" 
            className="bg-amber-600 text-white px-8 py-3 rounded-lg text-lg font-semibold hover:bg-amber-700 transition-colors"
          >
            Order Sampler Box
          </a>
        </div>
      </section>
    </div>
  )
}
