import { useState } from "react";
import { Button } from "@/components/ui/button";
import { toast } from "@/hooks/use-toast";
import { Mail, Zap } from "lucide-react";

export const NewsletterSignup = () => {
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setIsLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      toast({
        title: "Successfully subscribed! 🏆",
        description: "Welcome to the FitPro community. Get ready for exclusive fitness content!",
      });
      setEmail("");
      setIsLoading(false);
    }, 1000);
  };

  return (
    <section className="py-16 bg-gradient-to-r from-red-600 to-gray-800 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-20"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-2xl mx-auto text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Zap className="w-6 h-6 text-yellow-400" />
            <h3 className="text-2xl md:text-3xl font-bold text-white">
              Power Up Your Training
            </h3>
            <Zap className="w-6 h-6 text-yellow-400" />
          </div>
          
          <p className="text-white/90 text-lg mb-8">
            Get exclusive workout tips, new equipment releases, and athlete-approved training programs delivered to your inbox.
          </p>

          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <div className="flex-1">
              <input
                type="email"
                placeholder="Enter your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 rounded-lg border border-white/20 bg-white/10 backdrop-blur-sm text-white placeholder:text-white/70 focus:outline-none focus:ring-2 focus:ring-white/50 focus:border-white/50 focus:bg-white/15 transition-all duration-200"
                required
              />
            </div>
            <Button
              type="submit"
              disabled={isLoading}
              className="bg-white text-red-600 hover:bg-gray-100 font-bold px-6 py-3 rounded-lg shadow-lg hover:shadow-xl transition-all duration-200 transform hover:scale-105"
            >
              {isLoading ? "Joining..." : "Join Now"}
            </Button>
          </form>

          <p className="text-white/80 text-sm mt-4">
            No spam, unsubscribe anytime. Join 50K+ athletes already training smarter.
          </p>
        </div>
      </div>
    </section>
  );
};
