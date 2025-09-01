import { Header } from "@/components/Header/Header";
import { Footer } from "@/components/Footer/Footer";
import { ProductGrid } from "@/components/Products/ProductGrid";
import { ProductList } from "@/components/Products/ProductList";
import { useAppSelector, useAppDispatch } from "@/hooks/redux";
import { setSelectedCategory, clearFilters, sortProducts } from "@/store/slices/productsSlice";
import { Button } from "@/components/ui/button";
import { Grid, List, Filter, Trophy, Target, Search, SlidersHorizontal, Zap, Award, Dumbbell, TrendingUp, Users, Flame, X, Menu } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

export const ProductsPage = () => {
  const { filteredProducts, categories, selectedCategory } = useAppSelector((state) => state.products);
  const dispatch = useAppDispatch();
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [sortBy, setSortBy] = useState<'newest' | 'price-asc' | 'price-desc' | 'rating'>('newest');
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  const handleCategoryChange = (category: string) => {
    dispatch(setSelectedCategory(category));
    setShowMobileFilters(false); // Close mobile filters after selection
  };

  const handleSortChange = (sort: typeof sortBy) => {
    setSortBy(sort);
    dispatch(sortProducts(sort));
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <section className="bg-gradient-to-r from-red-600 via-gray-800 to-black text-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
          <div className="text-center">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold mb-4">
              Professional Fitness Equipment
            </h1>
            <p className="text-lg sm:text-xl text-red-400 max-w-3xl mx-auto">
              Trusted by athletes worldwide. Quality equipment for serious training.
            </p>
          </div>
        </div>
      </section>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

        {/* Mobile Filter Toggle */}
        <div className="lg:hidden mb-6">
          <Button
            onClick={() => setShowMobileFilters(!showMobileFilters)}
            className="w-full bg-white border border-gray-300 text-gray-700 hover:bg-gray-50 justify-between"
          >
            <span className="flex items-center gap-2">
              <Filter className="w-4 h-4" />
              Filters & Categories
            </span>
            {showMobileFilters ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </Button>
        </div>

        {/* Mobile Filters Overlay */}
        {showMobileFilters && (
          <div className="lg:hidden fixed inset-0 bg-black bg-opacity-50 z-40" onClick={() => setShowMobileFilters(false)}>
            <div className="bg-white w-80 max-w-full h-full p-6 overflow-y-auto" onClick={e => e.stopPropagation()}>
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-bold text-gray-900">Filters</h3>
                <Button variant="ghost" size="sm" onClick={() => setShowMobileFilters(false)}>
                  <X className="w-4 h-4" />
                </Button>
              </div>
              
              <div className="space-y-3">
                <h4 className="font-semibold text-gray-900 mb-3">Categories</h4>
                {categories.map((category) => (
                  <button
                    key={category}
                    className={cn(
                      "w-full text-left px-4 py-3 rounded-lg font-medium transition-colors",
                      selectedCategory === category 
                        ? "bg-red-500 text-white" 
                        : "text-gray-700 hover:bg-gray-100"
                    )}
                    onClick={() => handleCategoryChange(category)}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Desktop Sidebar */}
          <div className="hidden lg:block w-64 flex-shrink-0">
            <div className="bg-white rounded-lg border border-gray-200 p-6 sticky top-24">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-8 h-8 bg-red-500 rounded-lg flex items-center justify-center">
                  <Filter className="w-4 h-4 text-white" />
                </div>
                <h3 className="font-bold text-gray-900">Categories</h3>
              </div>
              
              <div className="space-y-2">
                {categories.map((category) => (
                  <button
                    key={category}
                    className={cn(
                      "w-full text-left px-4 py-3 rounded-lg font-medium transition-all duration-200",
                      selectedCategory === category 
                        ? "bg-red-500 text-white shadow-sm" 
                        : "text-gray-700 hover:bg-gray-50"
                    )}
                    onClick={() => handleCategoryChange(category)}
                  >
                    {category}
                  </button>
                ))}
              </div>

              {selectedCategory !== 'All' && (
                <button
                  className="mt-4 text-red-500 hover:text-red-600 font-medium text-sm"
                  onClick={() => dispatch(clearFilters())}
                >
                  Clear filters
                </button>
              )}
            </div>
          </div>

          {/* Main Content */}
          <div className="flex-1">
            {/* Controls Bar - Responsive */}
            <div className="bg-white rounded-lg border border-gray-200 p-4 sm:p-6 mb-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h2 className="text-xl sm:text-2xl font-bold text-gray-900">
                    {selectedCategory === 'All' ? 'All Equipment' : selectedCategory}
                  </h2>
                  <p className="text-gray-600 text-sm sm:text-base">
                    {filteredProducts.length} products available
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row gap-3 sm:items-center">
                  {/* Sort Dropdown */}
                  <div className="relative">
                    <select 
                      value={sortBy} 
                      onChange={(e) => handleSortChange(e.target.value as typeof sortBy)}
                      className="appearance-none bg-white border border-gray-300 rounded-lg px-4 py-2 pr-10 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-red-400 focus:border-red-400 w-full sm:w-auto"
                    >
                      <option value="newest">Latest</option>
                      <option value="price-asc">Price: Low to High</option>
                      <option value="price-desc">Price: High to Low</option>
                      <option value="rating">Best Rated</option>
                    </select>
                    <SlidersHorizontal className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                  </div>

                  {/* View Toggle */}
                  <div className="flex border border-gray-300 rounded-lg overflow-hidden">
                    <button
                      className={cn(
                        "px-3 py-2 text-sm font-medium transition-colors flex items-center gap-2",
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
                        "px-3 py-2 text-sm font-medium transition-colors flex items-center gap-2 border-l border-gray-300",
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
                </div>
              </div>
            </div>

            {/* Products Display */}
            {filteredProducts.length === 0 ? (
              <div className="bg-white rounded-lg border border-gray-200 p-8 sm:p-12 text-center">
                <div className="w-16 h-16 sm:w-20 sm:h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Search className="w-8 h-8 sm:w-10 sm:h-10 text-gray-400" />
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2">No products found</h3>
                <p className="text-gray-600 mb-6">
                  Try adjusting your filters or browse all categories
                </p>
                <Button 
                  onClick={() => dispatch(clearFilters())}
                  className="bg-red-500 hover:bg-red-600 text-white"
                >
                  <Target className="w-4 h-4 mr-2" />
                  Show All Products
                </Button>
              </div>
            ) : (
              <>
                {viewMode === 'grid' ? (
                  <ProductGrid products={filteredProducts} />
                ) : (
                  <ProductList products={filteredProducts} />
                )}
              </>
            )}
          </div>
        </div>

        {/* Expert Help CTA */}
        {filteredProducts.length > 0 && (
          <div className="mt-12 bg-gradient-to-r from-gray-900 to-red-900 rounded-lg p-6 sm:p-8 text-white text-center">
            <div className="max-w-2xl mx-auto">
              <div className="flex items-center justify-center gap-2 mb-4">
                <Trophy className="w-6 h-6 text-yellow-400" />
                <h3 className="text-xl sm:text-2xl font-bold">Need Expert Help?</h3>
              </div>
              
              <p className="text-gray-300 mb-6 text-sm sm:text-base">
                Our fitness experts can help you choose the right equipment for your goals.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <Button className="bg-red-500 hover:bg-red-600 text-white">
                  <Users className="w-4 h-4 mr-2" />
                  Get Expert Advice
                </Button>
                <Button variant="outline" className="border-white text-white hover:bg-white hover:text-gray-900">
                  <Zap className="w-4 h-4 mr-2" />
                  Live Chat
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
