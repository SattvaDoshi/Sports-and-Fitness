import { Link, useLocation } from "react-router-dom";
import { cn } from "@/lib/utils";
import { useAppSelector, useAppDispatch } from "@/hooks/redux";
import { setSelectedCategory } from "@/store/slices/productsSlice";

export const NavBar = () => {
  const location = useLocation();
  const dispatch = useAppDispatch();
  const { categories, selectedCategory } = useAppSelector((state) => state.products);

  const navItems = [
    { name: "Home", path: "/" },
    { name: "All Equipment", path: "/products" },
    { name: "New Arrivals", path: "/new" },
    { name: "Sale", path: "/sale" },
  ];

  const handleCategoryClick = (category: string) => {
    dispatch(setSelectedCategory(category));
  };

  return (
    <nav className="border-t border-gray-200">
      <div className="flex items-center space-x-8 py-4 overflow-x-auto">
        {/* Main Navigation */}
        {navItems.map((item) => (
          <Link
            key={item.name}
            to={item.path}
            className={cn(
              "text-sm font-semibold transition-all duration-200 whitespace-nowrap hover:text-red-600 relative",
              location.pathname === item.path
                ? "text-red-600 after:absolute after:bottom-[-16px] after:left-0 after:w-full after:h-0.5 after:bg-red-600 after:rounded-full"
                : "text-gray-700 hover:text-red-500"
            )}
          >
            {item.name}
          </Link>
        ))}

      </div>
    </nav>
  );
};
