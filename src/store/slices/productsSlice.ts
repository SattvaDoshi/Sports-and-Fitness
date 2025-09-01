import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  images: string[];
  category: string;
  brand: string;
  description: string;
  sizes: string[];
  colors: string[];
  rating: number;
  reviewCount: number;
  isNew?: boolean;
  isTrending?: boolean;
  isFeatured?: boolean;
  isOnSale?: boolean;
}

interface ProductsState {
  products: Product[];
  featuredProducts: Product[];
  trendingProducts: Product[];
  categories: string[];
  selectedCategory: string | null;
  loading: boolean;
  searchQuery: string;
  filteredProducts: Product[];
}

const dummyProducts: Product[] = [
  {
    id: '1',
    name: 'Pro Performance Running Shoes',
    price: 129,
    originalPrice: 179,
    images: [
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=1000&auto=format&fit=crop&q=60',
      'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=1000&auto=format&fit=crop&q=60'
    ],
    category: 'Footwear',
    brand: 'VELOCITY',
    description: 'Lightweight performance running shoes with advanced cushioning technology',
    sizes: ['US 7', 'US 8', 'US 9', 'US 10', 'US 11', 'US 12'],
    colors: ['Black', 'White', 'Blue', 'Red'],
    rating: 4.8,
    reviewCount: 342,
    isOnSale: true,
    isTrending: true,
  },
  {
    id: '2',
    name: 'Elite Workout Protein Shaker',
    price: 35,
    images: [
      'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=1000&auto=format&fit=crop&q=60',
      'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=1000&auto=format&fit=crop&q=60'
    ],
    category: 'Nutrition',
    brand: 'FUEL',
    description: 'BPA-free protein shaker with mixing ball and measurement markings',
    sizes: ['500ml', '750ml', '1L'],
    colors: ['Black', 'Blue', 'Red', 'Clear'],
    rating: 4.6,
    reviewCount: 156,
    isFeatured: true,
  },
  {
    id: '3',
    name: 'Olympic Weight Plate Set',
    price: 450,
    images: [
      'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1000&auto=format&fit=crop&q=60',
      'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=1000&auto=format&fit=crop&q=60'
    ],
    category: 'Strength Training',
    brand: 'IRON',
    description: 'Professional grade cast iron weight plates with rubber coating',
    sizes: ['2.5kg', '5kg', '10kg', '20kg'],
    colors: ['Black', 'Gray'],
    rating: 4.9,
    reviewCount: 89,
    isFeatured: true,
  },
  {
    id: '4',
    name: 'Smart Fitness Tracker Watch',
    price: 199,
    originalPrice: 249,
    images: [
      'https://images.unsplash.com/photo-1544117519-31a4b719223d?w=1000&auto=format&fit=crop&q=60',
      'https://images.unsplash.com/photo-1432888622747-4eb9a8efeb07?w=1000&auto=format&fit=crop&q=60'
    ],
    category: 'Wearable Tech',
    brand: 'APEX',
    description: 'Advanced fitness tracker with heart rate monitoring and GPS',
    sizes: ['Small', 'Medium', 'Large'],
    colors: ['Black', 'White', 'Blue', 'Pink'],
    rating: 4.7,
    reviewCount: 523,
    isNew: true,
    isTrending: true,
  },
  {
    id: '5',
    name: 'Premium Yoga Mat',
    price: 85,
    originalPrice: 110,
    images: [
      'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=1000&auto=format&fit=crop&q=60',
      'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=1000&auto=format&fit=crop&q=60'
    ],
    category: 'Yoga & Pilates',
    brand: 'ZEN',
    description: 'Eco-friendly cork and rubber yoga mat with alignment guides',
    sizes: ['Standard', 'Extra Long', 'Travel Size'],
    colors: ['Natural Cork', 'Purple', 'Teal', 'Pink'],
    rating: 4.8,
    reviewCount: 267,
    isOnSale: true,
  },
  {
    id: '6',
    name: 'Adjustable Dumbbells Set',
    price: 320,
    images: [
      'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=1000&auto=format&fit=crop&q=60',
      'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1000&auto=format&fit=crop&q=60'
    ],
    category: 'Strength Training',
    brand: 'POWER',
    description: 'Space-saving adjustable dumbbells with quick-change system',
    sizes: ['5-50lbs', '10-90lbs'],
    colors: ['Black', 'Silver'],
    rating: 4.5,
    reviewCount: 198,
    isFeatured: true,
    isNew: true,
  },
  {
    id: '7',
    name: 'Athletic Compression Wear Set',
    price: 95,
    images: [
      'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=1000&auto=format&fit=crop&q=60',
      'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=1000&auto=format&fit=crop&q=60'
    ],
    category: 'Apparel',
    brand: 'FLEX',
    description: 'Moisture-wicking compression shirt and leggings for optimal performance',
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    colors: ['Black', 'Navy', 'Gray', 'Red'],
    rating: 4.4,
    reviewCount: 412,
    isTrending: true,
  },
  {
    id: '8',
    name: 'Professional Boxing Gloves',
    price: 78,
    originalPrice: 95,
    images: [
      'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=1000&auto=format&fit=crop&q=60',
      'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=1000&auto=format&fit=crop&q=60'
    ],
    category: 'Combat Sports',
    brand: 'STRIKE',
    description: 'Premium leather boxing gloves with superior padding and wrist support',
    sizes: ['12oz', '14oz', '16oz'],
    colors: ['Black', 'Red', 'Blue', 'White'],
    rating: 4.7,
    reviewCount: 145,
    isOnSale: true,
  },
];

const initialState: ProductsState = {
  products: dummyProducts,
  featuredProducts: dummyProducts.filter(p => p.isFeatured),
  trendingProducts: dummyProducts.filter(p => p.isTrending),
  categories: [
    'All',
    'Footwear',
    'Strength Training',
    'Cardio Equipment',
    'Apparel',
    'Nutrition',
    'Yoga & Pilates',
    'Combat Sports',
    'Wearable Tech'
  ],
  selectedCategory: 'All',
  loading: false,
  searchQuery: '',
  filteredProducts: dummyProducts,
};

const productsSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    setSelectedCategory: (state, action: PayloadAction<string>) => {
      state.selectedCategory = action.payload;
      if (action.payload === 'All') {
        state.filteredProducts = state.products;
      } else {
        state.filteredProducts = state.products.filter(product => 
          product.category === action.payload
        );
      }
    },
    setSearchQuery: (state, action: PayloadAction<string>) => {
      state.searchQuery = action.payload;
      const query = action.payload.toLowerCase();
      
      let filtered = state.products.filter(product =>
        product.name.toLowerCase().includes(query) ||
        product.brand.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query) ||
        product.description.toLowerCase().includes(query)
      );

      // Apply category filter if one is selected
      if (state.selectedCategory && state.selectedCategory !== 'All') {
        filtered = filtered.filter(product => 
          product.category === state.selectedCategory
        );
      }

      state.filteredProducts = filtered;
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
    clearFilters: (state) => {
      state.selectedCategory = 'All';
      state.searchQuery = '';
      state.filteredProducts = state.products;
    },
    // Sports-specific reducers
    filterBySportType: (state, action: PayloadAction<'fitness' | 'running' | 'strength' | 'yoga' | 'combat' | 'all'>) => {
      const sportType = action.payload;
      if (sportType === 'all') {
        state.filteredProducts = state.products;
      } else if (sportType === 'fitness') {
        state.filteredProducts = state.products.filter(product =>
          product.category === 'Wearable Tech' ||
          product.category === 'Nutrition' ||
          product.category === 'Apparel'
        );
      } else if (sportType === 'running') {
        state.filteredProducts = state.products.filter(product =>
          product.category === 'Footwear' ||
          product.category === 'Cardio Equipment' ||
          product.name.toLowerCase().includes('running')
        );
      } else if (sportType === 'strength') {
        state.filteredProducts = state.products.filter(product =>
          product.category === 'Strength Training'
        );
      } else if (sportType === 'yoga') {
        state.filteredProducts = state.products.filter(product =>
          product.category === 'Yoga & Pilates'
        );
      } else if (sportType === 'combat') {
        state.filteredProducts = state.products.filter(product =>
          product.category === 'Combat Sports'
        );
      }
    },
    sortProducts: (state, action: PayloadAction<'price-asc' | 'price-desc' | 'rating' | 'newest'>) => {
      const sortBy = action.payload;
      
      state.filteredProducts.sort((a, b) => {
        switch (sortBy) {
          case 'price-asc':
            return a.price - b.price;
          case 'price-desc':
            return b.price - a.price;
          case 'rating':
            return b.rating - a.rating;
          case 'newest':
            return (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0);
          default:
            return 0;
        }
      });
    },
    filterByPriceRange: (state, action: PayloadAction<{ min: number; max: number }>) => {
      const { min, max } = action.payload;
      state.filteredProducts = state.products.filter(product =>
        product.price >= min && product.price <= max
      );
    },
    filterByBrand: (state, action: PayloadAction<string>) => {
      const brand = action.payload;
      if (brand === 'All') {
        state.filteredProducts = state.products;
      } else {
        state.filteredProducts = state.products.filter(product =>
          product.brand === brand
        );
      }
    },
  },
});

export const { 
  setSelectedCategory, 
  setSearchQuery, 
  setLoading,
  clearFilters,
  filterBySportType,
  sortProducts,
  filterByPriceRange,
  filterByBrand
} = productsSlice.actions;

export default productsSlice.reducer;
