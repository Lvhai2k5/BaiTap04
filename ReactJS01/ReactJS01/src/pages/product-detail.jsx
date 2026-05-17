import { useContext, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ProductContext } from '../components/context/product.context';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Thumbs } from 'swiper/modules';
import ProductCard from '../components/ProductCard';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/thumbs';

const ProductDetailPage = () => {
  const { productId } = useParams();
  const { products } = useContext(ProductContext);
  const [quantity, setQuantity] = useState(1);
  const [thumbsSwiper, setThumbsSwiper] = useState(null);

  const product = products.find(p => p.id === parseInt(productId));
  const relatedProducts = product?.relatedProducts
    ? products.filter(p => product.relatedProducts.includes(p.id))
    : [];

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-800 mb-4">Sản phẩm không tìm thấy</h1>
          <Link to="/" className="text-blue-600 hover:text-blue-800">
            Quay lại trang chủ
          </Link>
        </div>
      </div>
    );
  }

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  const handleAddToCart = () => {
    if (product.stock > 0) {
      console.log(`Thêm ${quantity} ${product.name} vào giỏ hàng`);
      // Add to cart logic
    }
  };

  const handleQuantityChange = (newQuantity) => {
    if (newQuantity > 0 && newQuantity <= product.stock) {
      setQuantity(newQuantity);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4">
        {/* Breadcrumb */}
        <div className="mb-6 text-sm text-gray-600">
          <Link to="/" className="hover:text-blue-600">Trang chủ</Link>
          <span className="mx-2">/</span>
          <Link to="/search" className="hover:text-blue-600">Sản phẩm</Link>
          <span className="mx-2">/</span>
          <span>{product.category}</span>
        </div>

        <div className="bg-white rounded-lg shadow-lg p-6 md:p-8 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Images section */}
            <div>
              {product.images && product.images.length > 1 ? (
                <div className="space-y-4">
                  {/* Main swiper */}
                  <Swiper
                    modules={[Navigation, Pagination, Thumbs]}
                    thumbs={{ swiper: thumbsSwiper }}
                    navigation
                    pagination={{ clickable: true }}
                    className="rounded-lg overflow-hidden bg-gray-200 h-96"
                  >
                    {product.images.map((image, idx) => (
                      <SwiperSlide key={idx}>
                        <div className="w-full h-full flex items-center justify-center">
                                  <img
                            src={image}
                            alt={`${product.name} - ${idx + 1}`}
                            loading="lazy"
                            onError={(e) => {
                              e.currentTarget.onerror = null;
                              e.currentTarget.src = 'https://via.placeholder.com/500x500/7dd3fc/ffffff?text=No+Image';
                            }}
                            className="w-full h-full object-cover"
                          />
                        </div>
                      </SwiperSlide>
                    ))}
                  </Swiper>

                  {/* Thumbnail swiper */}
                  <Swiper
                    onSwiper={setThumbsSwiper}
                    spaceBetween={10}
                    slidesPerView={4}
                    modules={[Thumbs]}
                    className="h-20"
                  >
                    {product.images.map((image, idx) => (
                      <SwiperSlide key={idx}>
                        <div className="border-2 border-transparent hover:border-blue-600 cursor-pointer rounded-lg overflow-hidden">
                          <img
                            src={image}
                            alt={`Thumbnail ${idx + 1}`}
                            loading="lazy"
                            onError={(e) => {
                              e.currentTarget.onerror = null;
                              e.currentTarget.src = 'https://via.placeholder.com/150x150/7dd3fc/ffffff?text=No+Image';
                            }}
                            className="w-full h-full object-cover"
                          />
                        </div>
                      </SwiperSlide>
                    ))}
                  </Swiper>
                </div>
              ) : (
                <div className="w-full h-96 bg-gray-200 rounded-lg overflow-hidden flex items-center justify-center">
                  <img
                    src={product.images?.[0]}
                    alt={product.name}
                    loading="lazy"
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = 'https://via.placeholder.com/500x500/7dd3fc/ffffff?text=No+Image';
                    }}
                    className="w-full h-full object-cover"
                  />
                </div>
              )}
            </div>

            {/* Details section */}
            <div className="flex flex-col justify-between">
              {/* Title and category */}
              <div>
                <div className="mb-4">
                  <span className="text-sm text-gray-500 bg-gray-100 px-3 py-1 rounded-full">
                    {product.category}
                  </span>
                </div>

                <h1 className="text-2xl md:text-3xl font-bold text-gray-800 mb-4">
                  {product.name}
                </h1>

                <p className="text-gray-600 mb-6 leading-relaxed">
                  {product.description}
                </p>

                {/* Tags */}
                {product.tags && product.tags.length > 0 && (
                  <div className="flex gap-2 mb-4 flex-wrap">
                    {product.tags.map((tag) => (
                      <span
                        key={tag}
                        className={`px-3 py-1 rounded-full text-xs font-semibold text-white ${
                          tag === 'new'
                            ? 'bg-blue-500'
                            : tag === 'bestseller'
                            ? 'bg-yellow-500'
                            : 'bg-green-500'
                        }`}
                      >
                        {tag === 'new' ? 'MỚI' : tag === 'bestseller' ? 'BÁN CHẠY' : tag.toUpperCase()}
                      </span>
                    ))}
                  </div>
                )}

                {/* Rating */}
                <div className="flex items-center gap-4 mb-6 py-4 border-y border-gray-200">
                  <div className="flex items-center gap-2">
                    <div className="flex text-yellow-500">
                      {[...Array(5)].map((_, i) => (
                        <span key={i} className={i < Math.floor(product.rating) ? '' : 'opacity-30'}>
                          ★
                        </span>
                      ))}
                    </div>
                    <span className="text-gray-700 font-semibold">{product.rating.toFixed(1)}</span>
                  </div>
                  <span className="text-gray-500 text-sm">({product.reviews} đánh giá)</span>
                  <span className="text-gray-500 text-sm ml-4">Đã bán: {product.sold}</span>
                </div>
              </div>

              {/* Price and stock */}
              <div className="mb-6">
                <div className="flex items-baseline gap-3 mb-2">
                  <span className="text-3xl font-bold text-red-600">
                    {product.price.toLocaleString('vi-VN')}đ
                  </span>
                  {product.originalPrice && (
                    <>
                      <span className="text-lg text-gray-400 line-through">
                        {product.originalPrice.toLocaleString('vi-VN')}đ
                      </span>
                      <span className="text-lg font-bold text-red-500 bg-red-50 px-2 py-1 rounded">
                        -{discount}%
                      </span>
                    </>
                  )}
                </div>

                <div className={`py-3 rounded-lg text-center font-semibold ${
                  product.stock > 10
                    ? 'text-green-600 bg-green-50'
                    : product.stock > 0
                    ? 'text-orange-600 bg-orange-50'
                    : 'text-red-600 bg-red-50'
                }`}>
                  {product.stock > 10
                    ? 'Còn hàng'
                    : product.stock > 0
                    ? `Chỉ còn ${product.stock} sản phẩm`
                    : 'Hết hàng'}
                </div>
              </div>

              {/* Quantity selector */}
              <div className="mb-6">
                <label className="block text-sm font-semibold text-gray-800 mb-3">
                  Số lượng
                </label>
                <div className="flex items-center gap-3 bg-gray-100 w-fit rounded-lg p-1">
                  <button
                    onClick={() => handleQuantityChange(quantity - 1)}
                    disabled={quantity <= 1}
                    className="px-4 py-2 text-gray-600 hover:text-gray-800 disabled:opacity-50"
                  >
                    −
                  </button>
                  <input
                    type="number"
                    value={quantity}
                    onChange={(e) => handleQuantityChange(parseInt(e.target.value))}
                    className="w-12 text-center bg-transparent font-semibold"
                    min="1"
                    max={product.stock}
                  />
                  <button
                    onClick={() => handleQuantityChange(quantity + 1)}
                    disabled={quantity >= product.stock}
                    className="px-4 py-2 text-gray-600 hover:text-gray-800 disabled:opacity-50"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Add to cart button */}
              <button
                onClick={handleAddToCart}
                disabled={product.stock === 0}
                className={`w-full py-3 rounded-lg font-bold text-white transition-all ${
                  product.stock > 0
                    ? 'bg-blue-600 hover:bg-blue-700 active:bg-blue-800'
                    : 'bg-gray-400 cursor-not-allowed'
                }`}
              >
                {product.stock > 0 ? 'Thêm vào giỏ hàng' : 'Hết hàng'}
              </button>
            </div>
          </div>
        </div>

        {/* Related products */}
        {relatedProducts.length > 0 && (
          <div>
            <h2 className="text-2xl font-bold text-gray-800 mb-6 border-b-4 border-blue-600 pb-2 w-fit">
              Sản phẩm tương tự
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {relatedProducts.map((related) => (
                <ProductCard key={related.id} product={related} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductDetailPage;
