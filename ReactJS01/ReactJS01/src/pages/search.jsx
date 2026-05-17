import { useContext } from 'react';
import { ProductContext } from '../components/context/product.context';
import SearchFilterBar from '../components/SearchFilterBar';
import ProductCard from '../components/ProductCard';

const SearchPage = () => {
  const { filteredProducts, filters } = useContext(ProductContext);

  return (
    <div className="min-h-screen bg-gray-100 py-8">
      <div className="max-w-7xl mx-auto px-4">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Danh sách sản phẩm</h1>
        <p className="text-gray-600 mb-8">
          {filters.searchTerm && (
            <>Kết quả tìm kiếm: <span className="font-semibold">"{filters.searchTerm}"</span> </>
          )}
          ({filteredProducts.length} sản phẩm)
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-8">
          {/* Filters */}
          <div className="lg:col-span-1">
            <div className="sticky top-4">
              <SearchFilterBar />
            </div>
          </div>

          {/* Products */}
          <div className="lg:col-span-3">
            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 md:gap-4">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div className="bg-white rounded-lg shadow-md p-12 text-center">
                <div className="text-6xl mb-4">🔍</div>
                <h2 className="text-2xl font-bold text-gray-800 mb-4">Không tìm thấy sản phẩm</h2>
                <p className="text-gray-600 mb-6">
                  Hãy thử thay đổi điều kiện tìm kiếm hoặc bộ lọc của bạn
                </p>
                <button
                  onClick={() => window.location.href = '/'}
                  className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Quay về trang chủ
                </button>
              </div>
            )}

            {/* Pagination info */}
            {filteredProducts.length > 0 && (
              <div className="mt-8 text-center text-gray-600">
                <p>Đang hiển thị {filteredProducts.length} kết quả</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SearchPage;
