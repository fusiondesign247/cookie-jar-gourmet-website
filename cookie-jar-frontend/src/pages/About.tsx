import { Heart, Users, Award, MapPin } from 'lucide-react'
import cookieStackImage from '../assets/images/cookie-stack.jpg'

export function About() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-amber-50 to-orange-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            Our Story
          </h1>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto">
            The Cookie Jar Gourmet was born out of a love for creativity, community, and the kind of 
            homemade cookies that make you pause, smile, and maybe close your eyes a little when you bite in.
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="prose prose-lg">
              <p className="text-lg text-gray-700 mb-6">
                Founded in Atlanta by a team passionate about flavor, we wanted to create something more than cookies—we wanted to create a movement. One where quality ingredients, imaginative recipes, and deep Southern roots collide.
              </p>
              <p className="text-lg text-gray-700 mb-6">
                What started as a small batch passion has grown into a full-fledged cookie experience—shipping across the U.S., showing up at your favorite events, and always ready to sweeten your day.
              </p>
            </div>
            <div>
              <img 
                src={cookieStackImage} 
                alt="Artisanal cookie making process" 
                className="w-full h-auto rounded-2xl shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Why People Love Us */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12">Why People Love The Cookie Jar Gourmet</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="bg-amber-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="text-amber-600" size={32} />
              </div>
              <h3 className="text-xl font-semibold mb-2">Gourmet Flavors</h3>
              <p className="text-gray-600">Nostalgic + inventive flavors that surprise and delight</p>
            </div>
            <div className="text-center">
              <div className="bg-amber-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="text-amber-600" size={32} />
              </div>
              <h3 className="text-xl font-semibold mb-2">Always Fresh</h3>
              <p className="text-gray-600">Baked fresh in small batches with love and care</p>
            </div>
            <div className="text-center">
              <div className="bg-amber-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <MapPin className="text-amber-600" size={32} />
              </div>
              <h3 className="text-xl font-semibold mb-2">Everywhere You Are</h3>
              <p className="text-gray-600">Delivery, shipping, catering & retail availability</p>
            </div>
            <div className="text-center">
              <div className="bg-amber-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="text-amber-600" size={32} />
              </div>
              <h3 className="text-xl font-semibold mb-2">Community-Driven</h3>
              <p className="text-gray-600">Black-owned, women-led, community-focused</p>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12">Our Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="text-4xl mb-4">✨</div>
              <h3 className="text-2xl font-semibold mb-4">Creativity</h3>
              <p className="text-gray-600">
                We push boundaries with bold flavor combinations that turn classic comfort into something extraordinary.
              </p>
            </div>
            <div className="text-center p-6">
              <div className="text-4xl mb-4">🧡</div>
              <h3 className="text-2xl font-semibold mb-4">Community</h3>
              <p className="text-gray-600">
                Every cookie connects us to our Atlanta roots and the people who make our journey possible.
              </p>
            </div>
            <div className="text-center p-6">
              <div className="text-4xl mb-4">💪</div>
              <h3 className="text-2xl font-semibold mb-4">Quality</h3>
              <p className="text-gray-600">
                From sourcing ingredients to the final bite, we never compromise on what makes a cookie truly special.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-amber-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">Join Our Cookie Community</h2>
          <p className="text-xl mb-8">
            Experience the flavors that are bringing people together, one cookie at a time.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="/shop" 
              className="bg-white text-amber-600 px-8 py-3 rounded-lg text-lg font-semibold hover:bg-gray-100 transition-colors"
            >
              Try Our Cookies
            </a>
            <a 
              href="/catering" 
              className="border-2 border-white text-white px-8 py-3 rounded-lg text-lg font-semibold hover:bg-white hover:text-amber-600 transition-colors"
            >
              Cater Your Event
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
