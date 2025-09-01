import { Header } from "@/components/Header/Header";
import { Footer } from "@/components/Footer/Footer";
import { ProductGrid } from "@/components/Products/ProductGrid";
import { ProductList } from "@/components/Products/ProductList";
import { useAppSelector } from "@/hooks/redux";
import { Button } from "@/components/ui/button";
import { Grid, List, Tag, Clock, Flame, Target, Trophy, Percent } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

export const SalePage = () => {
  const { products } = useAppSelector((state) => state.products);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  // Filter products for sale items
  const saleProducts = products.filter(product => product.isOnSale);

  // Calculate max discount
  const maxDiscount = saleProducts.length > 0 
    ? Math.max(...saleProducts
        .filter(p => p.originalPrice)
        .map(p => Math.round(((p.originalPrice! - p.price) / p.originalPrice!) * 100)))
    : 0;

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-red-600 via-gray-800 to-black text-white py-4 sm:py-10 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r  opacity-30"></div>
        
        <div className="mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="text-center">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 text-white px-4 py-2 rounded-full text-sm font-bold mb-6">
              <Flame className="w-4 h-4 animate-bounce" />
              Limited Time Only
              <Clock className="w-4 h-4" />
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black mb-6">
              Fitness Equipment 
              <span className=" text-yellow-400"> SALE</span>
            </h1>
            
            {maxDiscount > 0 && (
              <div className="inline-flex items-center gap-2 bg-yellow-500 text-black px-6 py-3 rounded-full text-xl font-black">
                <Percent className="w-6 h-6" />
                Save up to {maxDiscount}% OFF
              </div>
            )}
          </div>
        </div>
      </section>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        
        {/* Controls */}
        <div className="bg-white rounded-lg border border-gray-200 p-4 sm:p-6 mb-8">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Sale Equipment</h2>
              <div className="flex items-center gap-4">
                <span className="text-gray-600">
                  {saleProducts.length} discounted products
                </span>
                {saleProducts.length > 0 && (
                  <span className="bg-red-500 text-white px-3 py-1 text-sm rounded-full font-bold flex items-center gap-1">
                    <Flame className="w-3 h-3" />
                    Sale
                  </span>
                )}
              </div>
            </div>

            {/* View Toggle */}
            {saleProducts.length > 0 && (
              <div className="flex border border-gray-300 rounded-lg overflow-hidden">
                <button
                  className={cn(
                    "px-4 py-2 text-sm font-medium transition-colors flex items-center gap-2",
                    viewMode === 'grid'
                      ? "bg-red-500 text-white" 
                      : "bg-white text-gray-700 hover:bg-gray-50"
                  )}
                  onClick={() => setViewMode('grid')}
                >
                  <Grid className="w-4 h-4" />
                  <span className="hidden sm:inline">Grid</span>
                </button>
                <button
                  className={cn(
                    "px-4 py-2 text-sm font-medium transition-colors flex items-center gap-2 border-l border-gray-300",
                    viewMode === 'list'
                      ? "bg-red-500 text-white" 
                      : "bg-white text-gray-700 hover:bg-gray-50"
                  )}
                  onClick={() => setViewMode('list')}
                >
                  <List className="w-4 h-4" />
                  <span className="hidden sm:inline">List</span>
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Products Display */}
        <div className="min-h-[50vh]">
          {saleProducts.length > 0 ? (
            viewMode === 'grid' ? (
              <ProductGrid products={saleProducts} />
            ) : (
              <ProductList products={saleProducts} />
            )
          ) : (
            <div className="bg-white rounded-lg border border-gray-200 p-8 sm:p-12 text-center">
              <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Tag className="w-10 h-10 text-red-500" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                No Sale Items Currently
              </h3>
              <p className="text-gray-600 mb-8">
                Check back soon for amazing deals on professional fitness equipment.
              </p>
              <Button 
                onClick={() => window.location.href = '/products'}
                className="bg-red-500 hover:bg-red-600 text-white px-8 py-3"
              >
                <Target className="w-4 h-4 mr-2" />
                Browse All Equipment
              </Button>
            </div>
          )}
        </div>

        {/* Sale Alert CTA */}
        {saleProducts.length > 0 && (
          <div className="mt-12 bg-gradient-to-r from-yellow-400 via-red-500 to-red-600 rounded-lg p-6 sm:p-8 text-white text-center">
            <div className="max-w-2xl mx-auto">
              <div className="flex items-center justify-center gap-2 mb-4">
                <Flame className="w-6 h-6 animate-pulse" />
                <h3 className="text-xl sm:text-2xl font-black">Don't Miss Out!</h3>
                <Clock className="w-6 h-6" />
              </div>
              
              <p className="text-white/90 mb-6 text-sm sm:text-base">
                These deals won't last forever. Grab your favorite equipment while prices are slashed!
              </p>
              
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <Button className="bg-white text-red-600 hover:bg-gray-100 font-bold">
                  <Trophy className="w-4 h-4 mr-2" />
                  Shop Sale Now
                </Button>
                <Button variant="outline" className="border-white text-white hover:bg-white hover:text-red-600 font-bold">
                  <Target className="w-4 h-4 mr-2" />
                  Set Price Alerts
                </Button>
              </div>
            </div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
};
