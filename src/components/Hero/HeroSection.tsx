import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ArrowRight, Play, CheckCircle } from "lucide-react";

export const HeroSection = () => {
  return (
    <section className="relative bg-white overflow-hidden">
      
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-12 min-h-[90vh]">
          {/* Left Content */}
          <div className="lg:col-span-6 flex flex-col justify-center px-6 lg:px-12 py-16 lg:py-24">
            {/* Category Badge */}
            <div className="flex items-center space-x-2 mb-6">
              <div className="w-2 h-2 bg-red-500 rounded-full"></div>
              <span className="text-sm font-medium text-gray-600 tracking-wide uppercase">
                Performance Equipment
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6">
              Built for
              <br />
              <span className="text-red-600">Champions</span>
            </h1>

            {/* Description */}
            <p className="text-lg text-gray-600 mb-8 leading-relaxed max-w-md">
              Professional-grade fitness equipment designed by athletes, 
              tested by champions. Elevate your training with gear that 
              delivers results.
            </p>

            {/* Features List */}
            <div className="space-y-3 mb-10">
              <div className="flex items-center space-x-3">
                <CheckCircle className="w-5 h-5 text-green-600" />
                <span className="text-gray-700">Commercial-grade durability</span>
              </div>
              <div className="flex items-center space-x-3">
                <CheckCircle className="w-5 h-5 text-green-600" />
                <span className="text-gray-700">Used by Olympic athletes</span>
              </div>
              <div className="flex items-center space-x-3">
                <CheckCircle className="w-5 h-5 text-green-600" />
                <span className="text-gray-700">Lifetime warranty available</span>
              </div>
            </div>

            <div className="">
              <Link to="/products">
                <Button className="bg-red-600 hover:bg-red-700 text-white px-8 py-4 text-lg font-semibold group">
                  Shop Collection
                  <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
            </div>

            {/* Social Proof */}
            <div className="mt-12 pt-8 border-t border-gray-200">
              <p className="text-sm text-gray-500 mb-4">Trusted by leading brands</p>
              <div className="flex items-center space-x-8 opacity-60">
                <div className="text-lg font-bold text-gray-400">NIKE</div>
                <div className="text-lg font-bold text-gray-400">ADIDAS</div>
                <div className="text-lg font-bold text-gray-400">UNDER ARMOUR</div>
                <div className="text-lg font-bold text-gray-400">PUMA</div>
              </div>
            </div>
          </div>

          {/* Right Visual */}
          <div className="lg:col-span-6 relative bg-gray-50">
            {/* Main Product Image */}
            <div className="absolute inset-0 flex items-center justify-center p-8">
              <div className="relative">
                {/* Background Circle */}
                <div className="absolute inset-0 bg-red-100 rounded-full scale-150 opacity-20"></div>
                
                {/* Product Image */}
                <img 
                  src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=600&auto=format&fit=crop&q=80"
                  alt="Premium fitness equipment"
                  className="relative z-10 w-96 h-96 object-contain drop-shadow-2xl"
                />

                {/* Floating Stats Cards */}
                <div className="absolute top-8 -left-8 bg-white rounded-lg shadow-lg p-4 z-20">
                  <div className="text-2xl font-bold text-gray-900">98%</div>
                  <div className="text-sm text-gray-600">Customer Satisfaction</div>
                </div>

                <div className="absolute bottom-12 -right-12 bg-white rounded-lg shadow-lg p-4 z-20">
                  <div className="text-2xl font-bold text-red-600">50K+</div>
                  <div className="text-sm text-gray-600">Active Users</div>
                </div>

                <div className="absolute top-1/2 -right-16 bg-red-600 text-white rounded-lg shadow-lg p-4 z-20">
                  <div className="text-xl font-bold">4.9★</div>
                  <div className="text-sm opacity-90">Rating</div>
                </div>
              </div>
            </div>

            {/* Background Pattern */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-red-200 to-transparent opacity-30"></div>
            <div className="absolute bottom-0 left-0 w-24 h-24 bg-gradient-to-tr from-gray-200 to-transparent opacity-40"></div>
          </div>
        </div>
      </div>

      {/* Bottom Stats Section */}
      <div className="border-t border-gray-100 bg-gray-50/50">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-2xl font-bold text-gray-900">500+</div>
              <div className="text-sm text-gray-600">Products</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-gray-900">150+</div>
              <div className="text-sm text-gray-600">Brands</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-gray-900">24/7</div>
              <div className="text-sm text-gray-600">Support</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-gray-900">99.9%</div>
              <div className="text-sm text-gray-600">Uptime</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
