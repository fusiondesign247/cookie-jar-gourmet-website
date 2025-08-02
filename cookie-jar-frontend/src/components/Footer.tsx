import { Instagram, Mail, MapPin } from 'lucide-react'

export function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <h3 className="text-2xl font-bold text-amber-400 mb-4">🍪 The Cookie Jar Gourmet</h3>
            <p className="text-gray-300 mb-4">
              Gourmet cookies baked with bold flavors and a whole lot of love. 
              Black-owned, women-led, community-driven.
            </p>
            <div className="flex items-center gap-2 text-gray-300 mb-2">
              <MapPin size={16} />
              <span>Based in Atlanta, GA</span>
            </div>
            <div className="flex items-center gap-2 text-gray-300">
              <Mail size={16} />
              <span>thecookiejar@email.com</span>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><a href="/shop" className="text-gray-300 hover:text-amber-400">Shop</a></li>
              <li><a href="/products" className="text-gray-300 hover:text-amber-400">Flavors</a></li>
              <li><a href="/catering" className="text-gray-300 hover:text-amber-400">Catering</a></li>
              <li><a href="/about" className="text-gray-300 hover:text-amber-400">About Us</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Follow Us</h4>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-300 hover:text-amber-400">
                <Instagram size={24} />
              </a>
            </div>
            <p className="text-gray-300 mt-4 text-sm">@TheCookieJarATL</p>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center">
          <p className="text-gray-400">
            © 2024 The Cookie Jar Gourmet. All rights reserved. | Terms | Privacy | Refund Policy
          </p>
        </div>
      </div>
    </footer>
  )
}
