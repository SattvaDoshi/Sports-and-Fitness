import { useAppSelector } from "@/hooks/redux";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Separator } from "@/components/ui/separator";
import { ShoppingBag, Shield, RotateCcw, Headphones, Dumbbell } from "lucide-react";

export const CartSummary = () => {
  const { items, itemCount } = useAppSelector((state) => state.cart);
  
  // Calculate subtotal from actual cart items (not using store's total)
  const subtotal = items.reduce((acc, item) => acc + (item.product.price * item.quantity), 0);
  
  // Calculate shipping based on subtotal - Free shipping over $75 for fitness equipment
  const shipping = subtotal >= 75 ? 0 : 9.99;
  
  // Calculate tax on subtotal only
  const tax = subtotal * 0.08; // 8% tax
  
  // Calculate final total
  const finalTotal = subtotal + shipping + tax;

  return (
    <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <div className="w-8 h-8 bg-red-100 rounded-full flex items-center justify-center">
          <ShoppingBag className="w-4 h-4 text-red-600" />
        </div>
        <h3 className="text-lg font-bold text-gray-900">Order Summary</h3>
      </div>
      
      {/* Price Breakdown */}
      <div className="space-y-3 mb-6">
        <div className="flex justify-between text-gray-600">
          <span>Subtotal ({itemCount} item{itemCount !== 1 ? 's' : ''})</span>
          <span className="font-medium">${subtotal.toFixed(2)}</span>
        </div>
        <div className="flex justify-between text-gray-600">
          <span>Shipping</span>
          <span className={`font-medium ${shipping === 0 ? "text-green-600" : ""}`}>
            {shipping === 0 ? "FREE" : `$${shipping.toFixed(2)}`}
          </span>
        </div>
        <div className="flex justify-between text-gray-600">
          <span>Tax</span>
          <span className="font-medium">${tax.toFixed(2)}</span>
        </div>
      </div>

      <Separator className="my-4" />

      <div className="flex justify-between text-xl font-bold text-gray-900 mb-6">
        <span>Total</span>
        <span>${finalTotal.toFixed(2)}</span>
      </div>

      {/* Free Shipping Incentive */}
      {shipping > 0 && (
        <div className="bg-green-50 border border-green-200 p-4 rounded-lg mb-6">
          <div className="flex items-center gap-2 text-green-700">
            <Dumbbell className="w-4 h-4" />
            <p className="text-sm font-medium">
              Add ${(75 - subtotal).toFixed(2)} more for free shipping!
            </p>
          </div>
        </div>
      )}

      {/* Action Buttons */}
      <div className="space-y-3 mb-6">
        <Link to="/checkout" className="w-full block">
          <Button className="w-full bg-red-500 hover:bg-red-600 text-white py-3 font-bold">
            Secure Checkout
          </Button>
        </Link>
        <Link to="/products" className="w-full block">
          <Button 
            variant="outline" 
            className="w-full border-gray-300 hover:border-red-400 hover:bg-red-50 py-3"
          >
            Continue Shopping
          </Button>
        </Link>
      </div>

      {/* Trust Indicators */}
      <div className="space-y-3 text-sm text-gray-600">
        <div className="flex items-center gap-3">
          <Shield className="w-4 h-4 text-green-500" />
          <span>Secure checkout with SSL encryption</span>
        </div>
        <div className="flex items-center gap-3">
          <RotateCcw className="w-4 h-4 text-blue-500" />
          <span>30-day return policy</span>
        </div>
        <div className="flex items-center gap-3">
          <Headphones className="w-4 h-4 text-purple-500" />
          <span>Expert support available 24/7</span>
        </div>
      </div>

      {/* Performance Guarantee */}
      <div className="mt-6 p-4 bg-red-50 rounded-lg border border-red-200">
        <div className="text-center">
          <Dumbbell className="w-6 h-6 text-red-500 mx-auto mb-2" />
          <p className="text-sm font-bold text-gray-900 mb-1">
            Performance Guarantee
          </p>
          <p className="text-xs text-gray-600">
            Professional-grade quality for serious athletes
          </p>
        </div>
      </div>
    </div>
  );
};
