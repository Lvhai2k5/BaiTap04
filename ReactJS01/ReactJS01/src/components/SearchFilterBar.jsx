import { useContext, useState } from 'react';
import { ProductContext } from './context/product.context';
import { categories, priceRanges, sortOptions } from '../util/mockData';

const SearchFilterBar = () => {
  const { filters, updateFilters } = useContext(ProductContext);
  const [searchInput, setSearchInput] = useState(filters.searchTerm);
  const [showFilters, setShowFilters] = useState(false);

  const handleSearch = (e) => {
    const value = e.target.value;
    setSearchInput(value);
    updateFilters({ searchTerm: value });
  };

  const handleCategoryChange = (category) => {
    updateFilters({ category });
  };

  const handlePriceRangeChange = (range) => {
    updateFilters({ priceRange: range });
  };

  const handleSortChange = (sortBy) => {
    updateFilters({ sortBy });
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-4 md:p-6">
      {/* Search bar */}
      <div className="mb-6">
        <div className="relative">
          <input
            type="text"
            placeholder="Tìm kiếm sản phẩm..."
            value={searchInput}
            onChange={handleSearch}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button className="absolute right-3 top-3 text-gray-400 hover:text-blue-600">
            🔍
          </button>
        </div>
      </div>

      {/* Desktop filters */}
      <div className="hidden md:grid md:grid-cols-4 gap-4">
        {/* Category filter */}
        <div>
          <h3 className="font-semibold text-gray-800 mb-3">Danh mục</h3>
          <div className="space-y-2">
            {categories.map((cat) => (
              <label key={cat} className="flex items-center cursor-pointer hover:text-blue-600">
                <input
                  type="radio"
                  name="category"
                  value={cat}
                  checked={filters.category === cat}
                  onChange={() => handleCategoryChange(cat)}
                  className="mr-2 cursor-pointer"
                />
                <span className="text-sm">{cat}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Price range filter */}
        <div>
          <h3 className="font-semibold text-gray-800 mb-3">Giá</h3>
          <div className="space-y-2">
            {priceRanges.map((range, idx) => (
              <label key={idx} className="flex items-center cursor-pointer hover:text-blue-600">
                <input
                  type="radio"
                  name="price"
                  checked={
                    filters.priceRange.min === range.min &&
                    filters.priceRange.max === range.max
                  }
                  onChange={() => handlePriceRangeChange(range)}
                  className="mr-2 cursor-pointer"
                />
                <span className="text-sm">{range.label}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Sort options */}
        <div>
          <h3 className="font-semibold text-gray-800 mb-3">Sắp xếp</h3>
          <div className="space-y-2">
            {sortOptions.map((option) => (
              <label key={option.value} className="flex items-center cursor-pointer hover:text-blue-600">
                <input
                  type="radio"
                  name="sort"
                  value={option.value}
                  checked={filters.sortBy === option.value}
                  onChange={() => handleSortChange(option.value)}
                  className="mr-2 cursor-pointer"
                />
                <span className="text-sm">{option.label}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Tags */}
        <div>
          <h3 className="font-semibold text-gray-800 mb-3">Nhãn</h3>
          <div className="space-y-2">
            <label className="flex items-center cursor-pointer hover:text-blue-600">
              <input type="checkbox" className="mr-2 cursor-pointer" />
              <span className="text-sm">Mới nhất</span>
            </label>
            <label className="flex items-center cursor-pointer hover:text-blue-600">
              <input type="checkbox" className="mr-2 cursor-pointer" />
              <span className="text-sm">Bán chạy</span>
            </label>
            <label className="flex items-center cursor-pointer hover:text-blue-600">
              <input type="checkbox" className="mr-2 cursor-pointer" />
              <span className="text-sm">Khuyến mãi</span>
            </label>
          </div>
        </div>
      </div>

      {/* Mobile filter toggle */}
      <div className="md:hidden">
        <button
          onClick={() => setShowFilters(!showFilters)}
          className="w-full flex items-center justify-between bg-blue-600 text-white px-4 py-2 rounded-lg font-semibold"
        >
          <span>Bộ lọc</span>
          <span>{showFilters ? '▲' : '▼'}</span>
        </button>

        {showFilters && (
          <div className="mt-4 space-y-4">
            {/* Mobile category */}
            <div>
              <h3 className="font-semibold text-gray-800 mb-2">Danh mục</h3>
              <select
                value={filters.category}
                onChange={(e) => handleCategoryChange(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg"
              >
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            {/* Mobile price */}
            <div>
              <h3 className="font-semibold text-gray-800 mb-2">Giá</h3>
              <select
                onChange={(e) => {
                  const selected = priceRanges[parseInt(e.target.value)];
                  handlePriceRangeChange(selected);
                }}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg"
              >
                {priceRanges.map((range, idx) => (
                  <option key={idx} value={idx}>
                    {range.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Mobile sort */}
            <div>
              <h3 className="font-semibold text-gray-800 mb-2">Sắp xếp</h3>
              <select
                value={filters.sortBy}
                onChange={(e) => handleSortChange(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg"
              >
                {sortOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default SearchFilterBar;
