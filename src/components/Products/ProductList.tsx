import { Product } from "@/store/slices/productsSlice";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Star, Heart, ShoppingBag, Zap, Trophy, Target, Award } from "lucide-react";
import { useAppDispatch, useAppSelector } from "@/hooks/redux";
import { addToWishlist, removeFromWishlist } from "@/store/slices/wishlistSlice";
import { addToCart } from "@/store/slices/cartSlice";
import { toast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";

interface ProductListProps {
  products: Product[];
  className?: string;
}

export const ProductList = ({ products, className }: ProductListProps) => {
  const dispatch = useAppDispatch();
  const wishlistItems = useAppSelector((state) => state.wishlist.items);

  const isInWishlist = (productId: string) =>
    wishlistItems.some((item) => item.id === productId);

  const handleWishlistToggle = (
    e: React.MouseEvent,
    product: Product
  ) => {
    e.preventDefault();
    e.stopPropagation();

    if (isInWishlist(product.id)) {
      dispatch(removeFromWishlist(product.id));
      toast({
        title: "Removed from favorites 💪",
        description: `${product.name} has been removed from your favorites.`,
      });
    } else {
      dispatch(addToWishlist(product));
      toast({
        title: "Added to favorites 🏆",
        description: `${product.name} has been saved for your training arsenal!`,
      });
    }
  };

  const handleAddToCart = (
    e: React.MouseEvent,
    product: Product
  ) => {
    e.preventDefault();
    e.stopPropagation();

    dispatch(
      addToCart({
        product,
        quantity: 1,
        selectedSize: product.sizes[0] || "One Size",
        selectedColor: product.colors[0] || "Default",
      })
    );

    toast({
      title: "Added to cart 💪",
      description: `${product.name} is ready to power your workouts!`,
    });
  };

  return (
    <div className={cn("space-y-6", className)}>
      {products.map((product) => (
        <div
          key={product.id}
          className="flex flex-col lg:flex-row gap-6 p-6 bg-white border border-gray-200 rounded-xl hover:shadow-lg hover:border-red-200 transition-all duration-200"
        >
          {/* Product Image */}
          <Link
            to={`/product/${product.id}`}
            className="w-full lg:w-64 h-64 lg:h-48 flex-shrink-0 overflow-hidden rounded-lg bg-gradient-to-br from-gray-50 to-slate-50 relative group"
          >
            <img
              src={product.images[0]}
              alt={product.name}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
            />
            {/* Overlay on hover */}
            <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
          </Link>

          {/* Product Details */}
          <div className="flex-1 flex flex-col justify-between">
            <div>
              {/* Header */}
              <div className="flex justify-between items-start mb-3">
                <div>
                  <p className="text-sm text-red-600 font-bold mb-1 tracking-wide uppercase">
                    {product.brand}
                  </p>
                  <Link to={`/product/${product.id}`}>
                    <h3 className="text-xl font-bold text-gray-900 hover:text-red-600 transition-colors line-clamp-2">
                      {product.name}
                    </h3>
                  </Link>
                  <p className="text-sm text-gray-600 mt-1 font-medium">{product.category}</p>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={(e) => handleWishlistToggle(e, product)}
                    className={cn(
                      "p-2 border-gray-300 hover:border-red-400 hover:bg-red-50",
                      isInWishlist(product.id) && "border-red-400 bg-red-50"
                    )}
                  >
                    <Heart
                      className={cn(
                        "w-4 h-4",
                        isInWishlist(product.id)
                          ? "fill-red-500 text-red-500"
                          : "text-gray-500"
                      )}
                    />
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={(e) => handleAddToCart(e, product)}
                    className="p-2 border-gray-300 hover:border-red-400 hover:bg-red-50"
                  >
                    <ShoppingBag className="w-4 h-4 text-gray-600 hover:text-red-600" />
                  </Button>
                </div>
              </div>

              {/* Description */}
              <p className="text-gray-600 text-sm leading-relaxed line-clamp-2 mb-3">
                {product.description}
              </p>

              {/* Rating */}
              <div className="flex items-center gap-2 mb-3">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={cn(
                        "w-4 h-4",
                        i < Math.floor(product.rating)
                          ? "fill-yellow-400 text-yellow-400"
                          : "fill-gray-200 text-gray-200"
                      )}
                    />
                  ))}
                </div>
                <span className="text-sm text-gray-500 font-medium">
                  {product.rating} ({product.reviewCount} reviews)
                </span>
                {product.rating >= 4.5 && (
                  <div className="flex items-center gap-1 ml-2">
                    <Trophy className="w-3 h-3 text-yellow-500" />
                    <span className="text-xs text-green-600 font-bold">Pro Grade</span>
                  </div>
                )}
              </div>

              {/* Badges */}
              <div className="flex gap-2 flex-wrap">
                {product.isNew && (
                  <span className="bg-blue-100 text-blue-700 px-3 py-1 text-xs font-bold rounded-full flex items-center gap-1">
                    <Zap className="w-3 h-3" />
                    New
                  </span>
                )}
                {product.isOnSale && (
                  <span className="bg-red-100 text-red-700 px-3 py-1 text-xs font-bold rounded-full">
                    Sale
                  </span>
                )}
                {product.isTrending && (
                  <span className="bg-red-50 text-red-600 px-3 py-1 text-xs font-bold rounded-full border border-red-200 flex items-center gap-1">
                    <Target className="w-3 h-3" />
                    Trending
                  </span>
                )}
                {product.isFeatured && (
                  <span className="bg-gray-100 text-gray-700 px-3 py-1 text-xs font-bold rounded-full flex items-center gap-1">
                    <Award className="w-3 h-3" />
                    Pro
                  </span>
                )}
              </div>
            </div>

            {/* Price and View Details */}
            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 mt-4">
              <div className="flex items-center gap-3">
                <span className="text-2xl font-bold text-gray-900">
                  ${product.price}
                </span>
                {product.originalPrice && (
                  <>
                    <span className="text-lg text-gray-400 line-through">
                      ${product.originalPrice}
                    </span>
                    <span className="text-sm font-bold text-red-600 bg-red-50 px-2 py-1 rounded-full">
                      Save ${(product.originalPrice - product.price).toFixed(2)}
                    </span>
                  </>
                )}
              </div>
              
              <Link to={`/product/${product.id}`}>
                <Button className="bg-red-600 hover:bg-red-700 text-white px-6 py-2 font-bold shadow-md hover:shadow-lg transition-all duration-200">
                  View Details
                </Button>
              </Link>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};
