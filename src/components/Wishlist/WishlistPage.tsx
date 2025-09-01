import { Header } from "@/components/Header/Header";
import { Footer } from "@/components/Footer/Footer";
import { useAppSelector, useAppDispatch } from "@/hooks/redux";
import { removeFromWishlist, clearWishlist } from "@/store/slices/wishlistSlice";
import { addToCart } from "@/store/slices/cartSlice";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Heart, ShoppingBag, X, ArrowLeft, Dumbbell, Trash2 } from "lucide-react";
import { toast } from "@/hooks/use-toast";

export const WishlistPage = () => {
  const { items } = useAppSelector((state) => state.wishlist);
  const dispatch = useAppDispatch();

  const handleRemoveFromWishlist = (productId: string, productName: string) => {
    dispatch(removeFromWishlist(productId));
    toast({
      title: "Removed from favorites 💪",
      description: `${productName} has been removed from your favorites.`,
    });
  };

  const handleAddToCart = (product: any) => {
    dispatch(addToCart({
      product,
      quantity: 1,
      selectedSize: product.sizes[0] || 'One Size',
      selectedColor: product.colors[0] || 'Default',
    }));
    
    toast({
      title: "Added to cart 💪",
      description: `${product.name} is ready to power your workouts!`,
    });
  };

  const handleClearWishlist = () => {
    dispatch(clearWishlist());
    toast({
      title: "Favorites cleared",
      description: "All items have been removed from your favorites.",
    });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Breadcrumb */}
        <Link 
          to="/products" 
          className="inline-flex items-center text-gray-600 hover:text-red-600 transition-colors mb-6"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Continue Shopping
        </Link>

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center">
              <Heart className="w-6 h-6 text-red-500 fill-current" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">My Favorites</h1>
              <p className="text-gray-600">
                {items.length === 0 
                  ? "No saved equipment yet" 
                  : `${items.length} item${items.length > 1 ? 's' : ''} saved for your training`
                }
              </p>
            </div>
          </div>
          
          {items.length > 0 && (
            <Button
              variant="outline"
              onClick={handleClearWishlist}
              className="border-red-300 text-red-600 hover:border-red-500 hover:bg-red-50"
            >
              <Trash2 className="w-4 h-4 mr-2" />
              Clear All
            </Button>
          )}
        </div>

        {/* Content */}
        {items.length === 0 ? (
          <div className="text-center py-16">
            <div className="w-24 h-24 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <Dumbbell className="w-12 h-12 text-red-500" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Your favorites list is empty
            </h2>
            <p className="text-gray-600 mb-8 max-w-md mx-auto">
              Save equipment you love for later! Heart the products you want to remember for your training.
            </p>
            <Link to="/products">
              <Button className="bg-red-500 hover:bg-red-600 text-white px-8 py-3">
                <Dumbbell className="w-4 h-4 mr-2" />
                Shop Equipment
              </Button>
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {items.map((product) => (
              <div key={product.id} className="bg-white rounded-lg border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow group">
                {/* Product Image */}
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Link to={`/product/${product.id}`}>
                    <img
                      src={product.images[0]}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </Link>
                  
                  {/* Remove Button */}
                  <Button
                    variant="ghost"
                    size="sm"
                    className="absolute top-3 right-3 bg-white/90 hover:bg-white p-2 opacity-0 group-hover:opacity-100 transition-opacity shadow-sm"
                    onClick={() => handleRemoveFromWishlist(product.id, product.name)}
                  >
                    <X className="w-4 h-4 text-red-500" />
                  </Button>
                </div>

                {/* Product Info */}
                <div className="p-4">
                  <div className="mb-3">
                    <p className="text-sm text-red-600 font-bold uppercase tracking-wide mb-1">{product.brand}</p>
                    <Link 
                      to={`/product/${product.id}`}
                      className="font-bold text-gray-900 hover:text-red-600 transition-colors line-clamp-2"
                    >
                      {product.name}
                    </Link>
                  </div>

                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <span className="text-xl font-bold text-gray-900">${product.price}</span>
                      {product.originalPrice && (
                        <span className="text-sm text-gray-400 line-through">
                          ${product.originalPrice}
                        </span>
                      )}
                    </div>
                  </div>

                  <Button
                    className="w-full bg-red-500 hover:bg-red-600 text-white font-bold"
                    onClick={() => handleAddToCart(product)}
                  >
                    <ShoppingBag className="w-4 h-4 mr-2" />
                    Add to Cart
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Continue Shopping CTA */}
        {items.length > 0 && (
          <div className="mt-12 text-center">
            <div className="bg-red-50 rounded-lg p-6 border border-red-200">
              <Dumbbell className="w-10 h-10 text-red-500 mx-auto mb-4" />
              <h3 className="text-lg font-bold text-gray-900 mb-2">
                Need more equipment for your home gym?
              </h3>
              <p className="text-gray-600 mb-6">
                Discover more professional-grade gear to complete your training setup!
              </p>
              <Link to="/products">
                <Button className="bg-red-500 hover:bg-red-600 text-white">
                  Continue Shopping
                </Button>
              </Link>
            </div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
};
