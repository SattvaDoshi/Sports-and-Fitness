import { Header } from "@/components/Header/Header";
import { Footer } from "@/components/Footer/Footer";
import { ProductGrid } from "@/components/Products/ProductGrid";
import { ProductList } from "@/components/Products/ProductList";
import { useAppSelector } from "@/hooks/redux";
import { Button } from "@/components/ui/button";
import { Grid, List, Zap, Target, TrendingUp, Dumbbell, Trophy } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

export const NewArrivalsPage = () => {
  const { products } = useAppSelector((state) => state.products);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  // Filter products for new arrivals
  const newArrivals = products.filter(product => product.isNew);

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-red-600 via-gray-800 to-black text-white py-6 sm:py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 text-white px-4 py-2 rounded-full text-sm font-bold mb-6">
              <Zap className="w-4 h-4" />
              Latest Releases
              <Trophy className="w-4 h-4 text-yellow-400" />
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black leading-tight mb-6">
              New Equipment
              <span className="block text-red-400">Just Dropped</span>
            </h1>

          </div>
        </div>
      </section>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">

        {/* Controls */}
        <div className="bg-white rounded-lg border border-gray-200 p-4 sm:p-6 mb-8">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Latest Equipment</h2>
              <div className="flex items-center gap-4">
                <span className="text-gray-600">
                  {newArrivals.length} new products available
                </span>
                {newArrivals.length > 0 && (
                  <span className="bg-blue-500 text-white px-3 py-1 text-sm rounded-full font-bold flex items-center gap-1">
                    <Zap className="w-3 h-3" />
                    New
                  </span>
                )}
              </div>
            </div>

            {/* View Toggle */}
            {newArrivals.length > 0 && (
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
          {newArrivals.length > 0 ? (
            viewMode === 'grid' ? (
              <ProductGrid products={newArrivals} />
            ) : (
              <ProductList products={newArrivals} />
            )
          ) : (
            <div className="bg-white rounded-lg border border-gray-200 p-8 sm:p-12 text-center">
              <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Zap className="w-10 h-10 text-blue-500" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                New Equipment Coming Soon
              </h3>
              <p className="text-gray-600 mb-8">
                We're constantly developing cutting-edge fitness equipment. Check back soon for the latest releases!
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

        {/* Expert Advice CTA */}
        {newArrivals.length > 0 && (
          <div className="mt-12 bg-gradient-to-r from-gray-900 to-red-900 rounded-lg p-6 sm:p-8 text-white text-center">
            <div className="max-w-2xl mx-auto">
              <div className="flex items-center justify-center gap-2 mb-4">
                <Dumbbell className="w-6 h-6 text-red-400" />
                <h3 className="text-xl sm:text-2xl font-bold">Need Training Guidance?</h3>
              </div>
              
              <p className="text-gray-300 mb-6 text-sm sm:text-base">
                Our certified trainers can help you get the most out of your new equipment.
              </p>
              
              <Button className="bg-red-500 hover:bg-red-600 text-white">
                <Trophy className="w-4 h-4 mr-2" />
                Get Training Tips
              </Button>
            </div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
};
