import { useAppSelector, useAppDispatch } from "@/hooks/redux";
import { removeFromCart, updateQuantity, setCartOpen } from "@/store/slices/cartSlice";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Minus, Plus, X, ShoppingBag, Target, Dumbbell, Zap, Trophy } from "lucide-react";
import { toast } from "@/hooks/use-toast";

export const CartDropdown = () => {
  const { items, total, isOpen } = useAppSelector((state) => state.cart);
  const dispatch = useAppDispatch();

  if (!isOpen) return null;

  const handleQuantityChange = (id: string, newQuantity: number) => {
    if (newQuantity === 0) {
      dispatch(removeFromCart(id));
      toast({
        title: "Equipment removed 💪",
        description: "Product has been removed from your training cart.",
      });
    } else {
      dispatch(updateQuantity({ id, quantity: newQuantity }));
    }
  };

  const handleRemoveItem = (id: string, productName: string) => {
    dispatch(removeFromCart(id));
    toast({
      title: "Equipment removed 💪", 
      description: `${productName} has been removed from your training cart.`,
    });
  };

  return (
    <>
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40"
        onClick={() => dispatch(setCartOpen(false))}
      />
      
      {/* Cart Dropdown */}
      <div className="fixed top-0 right-0 h-full w-full max-w-md bg-white shadow-2xl z-50 flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200 bg-gradient-to-r from-red-50 to-gray-50">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center border-2 border-red-200">
              <ShoppingBag className="w-5 h-5 text-red-600" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-gray-900">
                Training Cart
              </h2>
              <p className="text-sm text-gray-600">
                {items.length} {items.length === 1 ? 'item' : 'items'}
              </p>
            </div>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => dispatch(setCartOpen(false))}
            className="h-8 w-8 p-0 hover:bg-red-100 rounded-full"
          >
            <X className="w-4 h-4 text-gray-600" />
          </Button>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto p-6">
          {items.length === 0 ? (
            <div className="text-center py-16">
              <div className="w-20 h-20 bg-gradient-to-br from-red-100 to-gray-100 rounded-full flex items-center justify-center mx-auto mb-6 border-4 border-red-200">
                <Dumbbell className="w-10 h-10 text-red-500" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Your Training Cart is Empty</h3>
              <p className="text-gray-600 mb-2">Ready to build your home gym?</p>
              <p className="text-sm text-gray-500 mb-8">
                Add professional equipment to start your fitness journey!
              </p>
              <Link to="/products">
                <Button 
                  className="bg-red-500 hover:bg-red-600 text-white font-bold px-6 py-3 rounded-lg shadow-lg hover:shadow-xl transition-all duration-200"
                  onClick={() => dispatch(setCartOpen(false))}
                >
                  <Target className="w-4 h-4 mr-2" />
                  Shop Equipment
                </Button>
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              {items.map((item, index) => (
                <div key={item.id} className="group relative">
                  <div className="flex gap-4 p-4 bg-gradient-to-r from-gray-50 to-white rounded-xl border border-gray-200 hover:border-red-200 hover:shadow-md transition-all duration-200">
                    <div className="relative">
                      <img
                        src={item.product.images[0]}
                        alt={item.product.name}
                        className="w-16 h-16 object-cover rounded-lg bg-white border border-gray-200 shadow-sm"
                      />
                      {/* Pro badge */}
                      {item.product.rating >= 4.5 && (
                        <div className="absolute -top-1 -right-1 w-5 h-5 bg-yellow-500 rounded-full flex items-center justify-center">
                          <Trophy className="w-2 h-2 text-white" />
                        </div>
                      )}
                    </div>
                    
                    <div className="flex-1 min-w-0">
                      <h3 className="font-bold text-gray-900 truncate text-sm mb-1">
                        {item.product.name}
                      </h3>
                      <p className="text-xs text-red-600 font-bold uppercase tracking-wide mb-1">
                        {item.product.brand}
                      </p>
                      <p className="text-xs text-gray-500 mb-2">
                        {item.selectedSize} • {item.selectedColor}
                      </p>
                      
                      <div className="flex items-center justify-between">
                        <div className="flex flex-col">
                          <span className="font-bold text-gray-900 text-base">
                            ${item.product.price.toFixed(2)}
                          </span>
                          <span className="text-xs text-gray-500">
                            ${(item.product.price * item.quantity).toFixed(2)} total
                          </span>
                        </div>
                        
                        {/* Quantity Controls */}
                        <div className="flex items-center gap-1 bg-white border border-gray-300 rounded-lg overflow-hidden">
                          <Button
                            variant="ghost"
                            size="sm"
                            className="h-7 w-7 p-0 hover:bg-red-50 hover:text-red-600"
                            onClick={() => handleQuantityChange(item.id, item.quantity - 1)}
                          >
                            <Minus className="w-3 h-3" />
                          </Button>
                          <span className="text-sm w-8 text-center font-bold px-2">
                            {item.quantity}
                          </span>
                          <Button
                            variant="ghost"
                            size="sm"
                            className="h-7 w-7 p-0 hover:bg-green-50 hover:text-green-600"
                            onClick={() => handleQuantityChange(item.id, item.quantity + 1)}
                          >
                            <Plus className="w-3 h-3" />
                          </Button>
                        </div>
                      </div>
                    </div>
                    
                    {/* Remove Button */}
                    <Button
                      variant="ghost"
                      size="sm"
                      className="absolute top-2 right-2 h-6 w-6 p-0 opacity-0 group-hover:opacity-100 hover:bg-red-100 hover:text-red-600 rounded-full transition-all duration-200"
                      onClick={() => handleRemoveItem(item.id, item.product.name)}
                    >
                      <X className="w-3 h-3" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="border-t border-gray-200 bg-gradient-to-r from-gray-50 to-white">
            {/* Shipping Info */}
            <div className="px-6 py-4 bg-green-50 border-b border-green-200">
              <div className="flex items-center gap-2 text-green-700">
                <Zap className="w-4 h-4" />
                <span className="text-sm font-medium">
                  {total >= 75 ? 'Free shipping included!' : `Add $${(75 - total).toFixed(2)} for free shipping`}
                </span>
              </div>
            </div>
            
            {/* Total and Actions */}
            <div className="px-6 py-4">
              <div className="flex justify-between items-center mb-6">
                <div>
                  <span className="text-sm text-gray-600">Total Amount</span>
                  <div className="text-2xl font-black text-gray-900">
                    ${total.toFixed(2)}
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-xs text-gray-500">{items.length} items</div>
                  <div className="text-xs text-green-600 font-medium">Ready to ship</div>
                </div>
              </div>
              
              <div className="flex items-center justify-center gap-2">
                <Link to="/checkout" className="block">
                  <Button 
                    className="w-full bg-red-500 hover:bg-red-600 text-white font-bold py-3 text-base shadow-lg hover:shadow-xl transition-all duration-200"
                    onClick={() => dispatch(setCartOpen(false))}
                  >
                    <Trophy className="w-4 h-4 mr-2" />
                    Secure Checkout
                  </Button>
                </Link>
                
                <Link to="/cart">
                  <Button 
                    variant="outline" 
                    className="w-full border-2 border-gray-300 hover:border-red-400 hover:bg-red-50 font-bold py-2"
                    onClick={() => dispatch(setCartOpen(false))}
                  >
                    View Full Cart
                  </Button>
                </Link>
              </div>
              
              <div className="mt-2 text-center">
                <p className="text-xs text-gray-500">
                  🔒 Secure payment • 30-day return policy
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
};
