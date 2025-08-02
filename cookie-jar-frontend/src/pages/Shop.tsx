import { useState, useEffect } from 'react'
import { ShoppingCart, Plus, Minus } from 'lucide-react'
import cookiesOnPlateImage from '../assets/images/cookies-on-plate.jpg'

interface Cookie {
  id: number
  name: string
  description: string
  price: number
  category: string
}

interface CartItem {
  cookie_id: number
  quantity: number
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

export function Shop() {
  const [cookies, setCookies] = useState<Cookie[]>([])
  const [loading, setLoading] = useState(true)
  const [cart, setCart] = useState<CartItem[]>([])
  const [boxType, setBoxType] = useState('signature_6')
  const [showCheckout, setShowCheckout] = useState(false)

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

  const addToCart = (cookieId: number) => {
    setCart(prev => {
      const existing = prev.find(item => item.cookie_id === cookieId)
      if (existing) {
        return prev.map(item =>
          item.cookie_id === cookieId
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      }
      return [...prev, { cookie_id: cookieId, quantity: 1 }]
    })
  }

  const removeFromCart = (cookieId: number) => {
    setCart(prev => {
      const existing = prev.find(item => item.cookie_id === cookieId)
      if (existing && existing.quantity > 1) {
        return prev.map(item =>
          item.cookie_id === cookieId
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
      }
      return prev.filter(item => item.cookie_id !== cookieId)
    })
  }

  const getCartQuantity = (cookieId: number) => {
    const item = cart.find(item => item.cookie_id === cookieId)
    return item ? item.quantity : 0
  }

  const getTotalItems = () => {
    return cart.reduce((total, item) => total + item.quantity, 0)
  }

  const boxPrices = {
    signature_6: 21.00,
    signature_12: 42.00,
    build_your_own: 21.00,
    gift_box: 25.00
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="text-4xl mb-4">🍪</div>
          <p className="text-lg text-gray-600">Loading our shop...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-amber-50 to-orange-50 py-20 overflow-hidden">
        <div className="absolute inset-0 opacity-15">
          <img 
            src={cookiesOnPlateImage} 
            alt="Fresh baked cookies" 
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            Fresh-Baked & Shipped to Your Door
          </h1>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto mb-8">
            Order your favorite flavors online and enjoy The Cookie Jar Gourmet wherever you are.
          </p>
          <div className="bg-white rounded-lg p-4 inline-block shadow-md">
            <p className="text-sm text-gray-600">🕐 Order by 2 PM EST for same-day shipping</p>
            <p className="text-sm text-gray-600">📦 Nationwide delivery in 1–3 business days</p>
          </div>
        </div>
      </section>

      {/* Box Selection */}
      <section className="py-8 bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold mb-6">Choose Your Box</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {[
              { id: 'signature_6', name: 'Signature Box (6)', price: 21.00, desc: '6 assorted cookies' },
              { id: 'signature_12', name: 'Signature Box (12)', price: 42.00, desc: '12 assorted cookies' },
              { id: 'build_your_own', name: 'Build Your Own', price: 21.00, desc: 'Choose up to 6 flavors' },
              { id: 'gift_box', name: 'Gift Box', price: 25.00, desc: 'Perfect for gifting' }
            ].map((box) => (
              <div
                key={box.id}
                className={`border-2 rounded-lg p-4 cursor-pointer transition-colors ${
                  boxType === box.id ? 'border-amber-600 bg-amber-50' : 'border-gray-200 hover:border-amber-300'
                }`}
                onClick={() => setBoxType(box.id)}
              >
                <h3 className="font-semibold">{box.name}</h3>
                <p className="text-sm text-gray-600">{box.desc}</p>
                <p className="text-lg font-bold text-amber-600">${box.price.toFixed(2)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Cookie Selection */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-2xl font-bold">Select Your Cookies</h2>
            <div className="bg-amber-100 px-4 py-2 rounded-lg">
              <span className="font-semibold">Cart: {getTotalItems()} items</span>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {cookies.map((cookie) => (
              <div key={cookie.id} className="bg-white rounded-lg shadow-md border hover:shadow-lg transition-shadow">
                <div className="p-6">
                  <div className="text-center mb-4">
                    <div className="text-4xl mb-2">{cookieEmojis[cookie.name] || "🍪"}</div>
                    <h3 className="text-lg font-bold text-gray-900 mb-1">{cookie.name}</h3>
                    <p className="text-sm text-gray-600 mb-3">{cookie.description}</p>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => removeFromCart(cookie.id)}
                        className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center hover:bg-gray-300 transition-colors"
                        disabled={getCartQuantity(cookie.id) === 0}
                      >
                        <Minus size={16} />
                      </button>
                      <span className="w-8 text-center font-semibold">{getCartQuantity(cookie.id)}</span>
                      <button
                        onClick={() => addToCart(cookie.id)}
                        className="w-8 h-8 rounded-full bg-amber-600 text-white flex items-center justify-center hover:bg-amber-700 transition-colors"
                      >
                        <Plus size={16} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Checkout Button */}
      {cart.length > 0 && (
        <div className="fixed bottom-4 right-4">
          <button
            onClick={() => setShowCheckout(true)}
            className="bg-amber-600 text-white px-6 py-3 rounded-full shadow-lg hover:bg-amber-700 transition-colors flex items-center gap-2"
          >
            <ShoppingCart size={20} />
            Checkout (${boxPrices[boxType as keyof typeof boxPrices].toFixed(2)})
          </button>
        </div>
      )}

      {/* Simple Checkout Modal */}
      {showCheckout && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg p-6 max-w-md w-full">
            <h3 className="text-xl font-bold mb-4">Order Summary</h3>
            <div className="mb-4">
              <p className="font-semibold">Box Type: {boxType.replace('_', ' ').toUpperCase()}</p>
              <p className="font-semibold">Total: ${boxPrices[boxType as keyof typeof boxPrices].toFixed(2)}</p>
            </div>
            <div className="mb-4">
              <h4 className="font-semibold mb-2">Selected Cookies:</h4>
              {cart.map((item) => {
                const cookie = cookies.find(c => c.id === item.cookie_id)
                return cookie ? (
                  <div key={item.cookie_id} className="flex justify-between text-sm">
                    <span>{cookie.name}</span>
                    <span>x{item.quantity}</span>
                  </div>
                ) : null
              })}
            </div>
            <p className="text-sm text-gray-600 mb-4">
              This is a demo checkout. In a real implementation, this would connect to a payment processor.
            </p>
            <div className="flex gap-2">
              <button
                onClick={() => setShowCheckout(false)}
                className="flex-1 bg-gray-300 text-gray-700 py-2 px-4 rounded-lg hover:bg-gray-400 transition-colors"
              >
                Continue Shopping
              </button>
              <button
                onClick={() => {
                  alert('Order placed! (Demo mode)')
                  setShowCheckout(false)
                  setCart([])
                }}
                className="flex-1 bg-amber-600 text-white py-2 px-4 rounded-lg hover:bg-amber-700 transition-colors"
              >
                Place Order
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
