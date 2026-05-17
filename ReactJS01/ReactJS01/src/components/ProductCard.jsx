import { useState } from 'react';
import { Link } from 'react-router-dom';

const ProductCard = ({ product }) => {
  const [imageError, setImageError] = useState(false);
  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  const imageSrc = !imageError && product.images && product.images.length > 0 ? product.images[0] : null;

  return (
    <Link to={`/product/${product.id}`} className="group">
      <div className="bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-shadow duration-300 overflow-hidden h-full flex flex-col">
        <div className="relative overflow-hidden bg-sky-50 h-64">
          {imageSrc ? (
            <img
              src={imageSrc}
              alt={product.name}
              onError={() => setImageError(true)}
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-sky-100 text-sky-700">
              <div className="text-4xl">🖼️</div>
              <div className="text-sm font-semibold">Không có ảnh</div>
            </div>
          )}

          {discount > 0 && (
            <div className="absolute top-3 right-3 bg-red-600 text-white px-3 py-1 rounded-full text-xs font-semibold">
              -{discount}%
            </div>
          )}
          {product.tags && product.tags.length > 0 && (
            <div className="absolute top-3 left-3 flex flex-wrap gap-2">
              {product.tags.includes('new') && (
                <span className="bg-blue-600 text-white px-2 py-1 rounded-full text-[10px] font-bold">NEW</span>
              )}
              {product.tags.includes('bestseller') && (
                <span className="bg-orange-500 text-white px-2 py-1 rounded-full text-[10px] font-bold">HOT</span>
              )}
            </div>
          )}
        </div>

        <div className="p-4 flex-1 flex flex-col justify-between">
          <div>
            <h3 className="text-gray-900 font-semibold text-sm md:text-base line-clamp-2 mb-2">
              {product.name}
            </h3>
            <p className="text-gray-500 text-xs md:text-sm mb-3 line-clamp-3">
              {product.description}
            </p>
          </div>

          <div>
            <div className="flex items-center gap-2 mb-2 flex-wrap">
              <span className="text-lg md:text-xl font-bold text-red-600">
                {product.price.toLocaleString('vi-VN')}đ
              </span>
              {product.originalPrice && (
                <span className="text-sm text-gray-400 line-through">
                  {product.originalPrice.toLocaleString('vi-VN')}đ
                </span>
              )}
            </div>

            <div className="flex flex-col gap-2 text-xs md:text-sm">
              <div className="flex items-center gap-2 text-gray-700">
                <span className="text-yellow-500">★</span>
                <span>{product.rating.toFixed(1)}</span>
                <span className="text-gray-500">({product.reviews})</span>
              </div>
              <span className="text-gray-500">Đã bán: {product.sold}</span>
            </div>

            {product.stock < 10 && product.stock > 0 && (
              <p className="text-red-500 text-xs mt-3 font-semibold">
                Chỉ còn {product.stock} sản phẩm
              </p>
            )}
            {product.stock === 0 && (
              <p className="text-gray-400 text-xs mt-3 font-semibold">Hết hàng</p>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;
