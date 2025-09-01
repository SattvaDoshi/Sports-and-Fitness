import { FooterLinks } from "./FooterLinks";
import { NewsletterSignup } from "./NewsletterSignup";
import { Facebook, Instagram, Twitter, Youtube, Dumbbell, Target, MapPin, Phone, Mail, Award, Shield, Zap, Trophy } from "lucide-react";
import { Link } from "react-router-dom";

export const Footer = () => {
  const socialLinks = [
    { icon: Facebook, href: "#", label: "Facebook", color: "hover:text-blue-400" },
    { icon: Instagram, href: "#", label: "Instagram", color: "hover:text-pink-400" },
    { icon: Twitter, href: "#", label: "Twitter", color: "hover:text-blue-300" },
    { icon: Youtube, href: "#", label: "Youtube", color: "hover:text-red-400" },
  ];

  return (
    <footer className="bg-gradient-to-br from-gray-900 via-slate-800 to-black text-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-50"></div>
      
      <div className="container mx-auto px-4 py-16 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Brand Section */}
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-2 text-3xl font-bold mb-6 group">
              <Dumbbell className="w-8 h-8 text-red-500 group-hover:rotate-45 transition-transform duration-300" />
              <span className="bg-gradient-to-r from-red-400 to-gray-300 bg-clip-text text-transparent">
                FitPro
              </span>
            </Link>
            
            <p className="text-gray-300 mb-6 leading-relaxed">
              Your ultimate fitness partner. We provide professional-grade equipment and 
              expert guidance to help athletes achieve peak performance and exceed their limits.
            </p>

            {/* Contact info */}
            <div className="space-y-3 mb-6 text-sm">
              <div className="flex items-center gap-3 text-gray-400">
                <MapPin className="w-4 h-4 text-red-400" />
                <span>456 Fitness Ave, Gym City, FC 67890</span>
              </div>
              <div className="flex items-center gap-3 text-gray-400">
                <Phone className="w-4 h-4 text-red-400" />
                <span>1-800-FITPRO (348-776)</span>
              </div>
              <div className="flex items-center gap-3 text-gray-400">
                <Mail className="w-4 h-4 text-red-400" />
                <span>support@fitpro.com</span>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex space-x-4">
              {socialLinks.map(({ icon: Icon, href, label, color }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className={`w-12 h-12 bg-white/10 rounded-full flex items-center justify-center transition-all duration-300 backdrop-blur-sm border border-white/20 ${color} hover:scale-110 hover:bg-white/20`}
                >
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Footer Links */}
          <div className="lg:col-span-3">
            <FooterLinks />
          </div>
        </div>

        {/* Trust indicators */}
        <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 mb-8 border border-white/10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            <div className="flex flex-col items-center">
              <div className="w-12 h-12 bg-red-500/20 rounded-full flex items-center justify-center mb-2">
                <Award className="w-6 h-6 text-red-400" />
              </div>
              <span className="text-gray-300 text-sm font-medium">Pro Quality</span>
              <span className="text-gray-500 text-xs">Commercial Grade</span>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-12 h-12 bg-yellow-500/20 rounded-full flex items-center justify-center mb-2">
                <Trophy className="w-6 h-6 text-yellow-400" />
              </div>
              <span className="text-gray-300 text-sm font-medium">50K+ Athletes</span>
              <span className="text-gray-500 text-xs">4.9/5 Rating</span>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-12 h-12 bg-blue-500/20 rounded-full flex items-center justify-center mb-2">
                <Shield className="w-6 h-6 text-blue-400" />
              </div>
              <span className="text-gray-300 text-sm font-medium">24/7 Support</span>
              <span className="text-gray-500 text-xs">Expert Guidance</span>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-12 h-12 bg-green-500/20 rounded-full flex items-center justify-center mb-2">
                <Zap className="w-6 h-6 text-green-400" />
              </div>
              <span className="text-gray-300 text-sm font-medium">Fast Shipping</span>
              <span className="text-gray-500 text-xs">Orders Over $75</span>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center gap-2 mb-4 md:mb-0">
              <Target className="w-5 h-5 text-red-400" />
              <p className="text-gray-400 text-sm">
                © 2025 FitPro. All rights reserved. Engineered for{" "}
                <span className="text-red-400 font-semibold">champions</span>{" "}
                worldwide.
              </p>
            </div>
            
            <div className="flex flex-wrap justify-center gap-6 text-sm">
              <Link 
                to="/privacy" 
                className="text-gray-500 hover:text-red-400 transition-colors duration-200 hover:underline"
              >
                Privacy Policy
              </Link>
              <Link 
                to="/terms" 
                className="text-gray-500 hover:text-red-400 transition-colors duration-200 hover:underline"
              >
                Terms of Service
              </Link>
              <Link 
                to="/cookies" 
                className="text-gray-500 hover:text-red-400 transition-colors duration-200 hover:underline"
              >
                Cookie Policy
              </Link>
              <Link 
                to="/accessibility" 
                className="text-gray-500 hover:text-red-400 transition-colors duration-200 hover:underline"
              >
                Accessibility
              </Link>
            </div>
          </div>

          {/* Fitness motivation message */}
          <div className="text-center mt-6 pt-6 border-t border-white/5">
            <p className="text-gray-500 text-xs flex items-center justify-center gap-2">
              <Dumbbell className="w-3 h-3" />
              Every purchase supports athlete development programs
              <Trophy className="w-3 h-3 text-yellow-400" />
            </p>
          </div>
        </div>
      </div>

      {/* Bottom decorative element */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden">
        <svg 
          viewBox="0 0 1200 120" 
          preserveAspectRatio="none" 
          className="relative block w-full h-12 opacity-20"
        >
          <path 
            d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" 
            fill="currentColor"
            className="text-red-500"
          />
        </svg>
      </div>
    </footer>
  );
};
