import { Header } from "@/components/Header/Header";
import { Footer } from "@/components/Footer/Footer";
import { AddressList } from "@/components/Profile/AddressList";
import { AddressModal } from "@/components/Profile/AddressModal";
import { useAppSelector } from "@/hooks/redux";
import { Link } from "react-router-dom";
import { ArrowLeft, Plus, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";

export const AddressPage = () => {
  const { addresses } = useAppSelector((state) => state.user);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleAddAddress = () => {
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Breadcrumb */}
        <div className="mb-8">
          <Link 
            to="/profile" 
            className="inline-flex items-center text-gray-600 hover:text-red-600 transition-colors"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Profile
          </Link>
        </div>

        {/* Page Header */}
        <div className="bg-white rounded-lg border border-gray-200 shadow-sm p-6 mb-8">
          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center">
                <MapPin className="w-6 h-6 text-red-600" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-gray-900">
                  Delivery Addresses
                </h1>
                <p className="text-gray-600">
                  {addresses.length === 0 
                    ? "No addresses saved yet" 
                    : `${addresses.length} address${addresses.length > 1 ? 'es' : ''} saved`
                  }
                </p>
              </div>
            </div>
            
            <Button 
              onClick={handleAddAddress}
              className="bg-red-500 hover:bg-red-600 text-white font-bold px-6 py-3"
            >
              <Plus className="w-5 h-5 mr-2" />
              Add New Address
            </Button>
          </div>
        </div>

        {/* Address List */}
        <div className="bg-white rounded-lg border border-gray-200 shadow-sm">
          {addresses.length === 0 ? (
            <div className="text-center py-16">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <MapPin className="w-8 h-8 text-gray-400" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">No addresses yet</h3>
              <p className="text-gray-600 mb-6">
                Add a delivery address to get your fitness equipment delivered quickly.
              </p>
              <Button 
                onClick={handleAddAddress}
                className="bg-red-500 hover:bg-red-600 text-white"
              >
                <Plus className="w-4 h-4 mr-2" />
                Add Your First Address
              </Button>
            </div>
          ) : (
            <AddressList />
          )}
        </div>

        {/* Info Section */}
        <div className="mt-8 bg-red-50 border border-red-200 rounded-lg p-6">
          <h3 className="font-bold text-gray-900 mb-2">Delivery Information</h3>
          <ul className="text-sm text-gray-700 space-y-1">
            <li>• Standard delivery: 3-5 business days</li>
            <li>• Express delivery: 1-2 business days (additional charges apply)</li>
            <li>• Free delivery on orders over $75</li>
            <li>• Large equipment may require special delivery arrangements</li>
          </ul>
        </div>
      </main>

      <Footer />

      {/* Address Modal */}
      <AddressModal 
        isOpen={isModalOpen} 
        onClose={handleCloseModal} 
      />
    </div>
  );
};
