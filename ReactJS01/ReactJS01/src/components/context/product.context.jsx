import { createContext, useState } from 'react';
import { mockProducts, mockPromotions } from '../../util/mockData';

export const ProductContext = createContext({
  products: [],
  promotions: [],
  filteredProducts: [],
  selectedProduct: null,
  filters: {
    category: "Tất cả",
    priceRange: { min: 0, max: Infinity },
    searchTerm: "",
    sortBy: "newest"
  }
});

export const ProductWrapper = (props) => {
  const [products] = useState(mockProducts);
  const [promotions] = useState(mockPromotions);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [filters, setFilters] = useState({
    category: "Tất cả",
    priceRange: { min: 0, max: Infinity },
    searchTerm: "",
    sortBy: "newest"
  });
  const [filteredProducts, setFilteredProducts] = useState(mockProducts);

  const updateFilters = (newFilters) => {
    const updated = { ...filters, ...newFilters };
    setFilters(updated);
    applyFilters(updated);
  };

  const applyFilters = (currentFilters) => {
    let result = products;

    // Filter by search term
    if (currentFilters.searchTerm) {
      result = result.filter(p =>
        p.name.toLowerCase().includes(currentFilters.searchTerm.toLowerCase()) ||
        p.description.toLowerCase().includes(currentFilters.searchTerm.toLowerCase())
      );
    }

    // Filter by category
    if (currentFilters.category && currentFilters.category !== "Tất cả") {
      result = result.filter(p => p.category === currentFilters.category);
    }

    // Filter by price range
    result = result.filter(p =>
      p.price >= currentFilters.priceRange.min &&
      p.price <= currentFilters.priceRange.max
    );

    // Sort
    switch (currentFilters.sortBy) {
      case "price-asc":
        result.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        result.sort((a, b) => b.price - a.price);
        break;
      case "bestseller":
        result.sort((a, b) => b.sold - a.sold);
        break;
      case "rating":
        result.sort((a, b) => b.rating - a.rating);
        break;
      case "newest":
      default:
        result.sort((a, b) => b.id - a.id);
        break;
    }

    setFilteredProducts(result);
  };

  const selectProduct = (productId) => {
    const product = products.find(p => p.id === productId);
    setSelectedProduct(product);
  };

  const value = {
    products,
    promotions,
    selectedProduct,
    setSelectedProduct: selectProduct,
    filteredProducts,
    filters,
    updateFilters
  };

  return <ProductContext.Provider value={value} {...props} />;
};
