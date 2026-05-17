// Mock data for products
export const mockProducts = [
  {
    id: 1,
    name: "Sản phẩm nổi bật 1",
    price: 299000,
    category: "Electronics",
    images: [
      "https://via.placeholder.com/500x500?text=Product+1+Image+1",
      "https://via.placeholder.com/500x500?text=Product+1+Image+2",
      "https://via.placeholder.com/500x500?text=Product+1+Image+3"
    ],
    description: "Đây là sản phẩm nổi bật với chất lượng cao",
    stock: 50,
    sold: 128,
    rating: 4.5,
    reviews: 45,
    featured: true,
    tags: ["new", "bestseller"],
    relatedProducts: [2, 3, 4]
  },
  {
    id: 2,
    name: "Sản phẩm bán chạy 1",
    price: 199000,
    category: "Fashion",
    images: ["https://via.placeholder.com/500x500?text=Product+2"],
    description: "Sản phẩm bán chạy nhất",
    stock: 100,
    sold: 256,
    rating: 4.7,
    reviews: 78,
    featured: false,
    tags: ["bestseller"],
    relatedProducts: [1, 3, 5]
  },
  {
    id: 3,
    name: "Sản phẩm mới 1",
    price: 349000,
    category: "Home",
    images: ["https://via.placeholder.com/500x500?text=Product+3"],
    description: "Sản phẩm vừa phát hành",
    stock: 75,
    sold: 45,
    rating: 4.3,
    reviews: 23,
    featured: true,
    tags: ["new"],
    relatedProducts: [1, 2, 4]
  },
  {
    id: 4,
    name: "Sản phẩm khuyến mãi",
    price: 99000,
    originalPrice: 199000,
    category: "Fashion",
    images: ["https://via.placeholder.com/500x500?text=Product+4"],
    description: "Giảm giá lên đến 50%",
    stock: 25,
    sold: 89,
    rating: 4.2,
    reviews: 34,
    featured: false,
    tags: ["promotion"],
    relatedProducts: [2, 5, 6]
  },
  {
    id: 5,
    name: "Sản phẩm cao cấp",
    price: 599000,
    category: "Electronics",
    images: ["https://via.placeholder.com/500x500?text=Product+5"],
    description: "Sản phẩm cao cấp với công nghệ mới nhất",
    stock: 15,
    sold: 34,
    rating: 4.8,
    reviews: 12,
    featured: true,
    tags: ["premium"],
    relatedProducts: [1, 3, 6]
  },
  {
    id: 6,
    name: "Sản phẩm tiết kiệm",
    price: 149000,
    category: "Fashion",
    images: ["https://via.placeholder.com/500x500?text=Product+6"],
    description: "Chất lượng tốt với giá phải chăng",
    stock: 60,
    sold: 167,
    rating: 4.4,
    reviews: 56,
    featured: false,
    tags: ["bestseller"],
    relatedProducts: [2, 4, 5]
  },
  {
    id: 7,
    name: "Sản phẩm mới 2",
    price: 279000,
    category: "Home",
    images: ["https://via.placeholder.com/500x500?text=Product+7"],
    description: "Mẫu mới vừa ra mắt",
    stock: 40,
    sold: 12,
    rating: 4.1,
    reviews: 8,
    featured: false,
    tags: ["new"],
    relatedProducts: [3, 5, 8]
  },
  {
    id: 8,
    name: "Sản phẩm bán chạy 2",
    price: 189000,
    category: "Fashion",
    images: ["https://via.placeholder.com/500x500?text=Product+8"],
    description: "Lựa chọn hàng đầu của khách hàng",
    stock: 80,
    sold: 312,
    rating: 4.6,
    reviews: 92,
    featured: false,
    tags: ["bestseller"],
    relatedProducts: [2, 6, 7]
  }
];

// Mock promotions
export const mockPromotions = [
  {
    id: 1,
    title: "SALE KHỦNG 50%",
    description: "Giảm giá lên đến 50% cho các sản phẩm được chọn",
    image: "https://via.placeholder.com/600x300?text=Promotion+50%",
    discount: "50%",
    endDate: "2026-06-30"
  },
  {
    id: 2,
    title: "Mua 2 tặng 1",
    description: "Mua 2 sản phẩm bất kỳ tặng 1 sản phẩm khác",
    image: "https://via.placeholder.com/600x300?text=Buy+2+Get+1",
    discount: "33%",
    endDate: "2026-06-15"
  },
  {
    id: 3,
    title: "Miễn phí vận chuyển",
    description: "Đơn hàng từ 500.000đ trở lên được miễn phí vận chuyển",
    image: "https://via.placeholder.com/600x300?text=Free+Shipping",
    discount: "Miễn phí",
    endDate: "2026-07-01"
  }
];

export const categories = [
  "Tất cả",
  "Electronics",
  "Fashion",
  "Home"
];

export const priceRanges = [
  { label: "Dưới 100.000đ", min: 0, max: 100000 },
  { label: "100.000đ - 300.000đ", min: 100000, max: 300000 },
  { label: "300.000đ - 500.000đ", min: 300000, max: 500000 },
  { label: "Trên 500.000đ", min: 500000, max: Infinity }
];

export const sortOptions = [
  { value: "newest", label: "Mới nhất" },
  { value: "price-asc", label: "Giá thấp đến cao" },
  { value: "price-desc", label: "Giá cao đến thấp" },
  { value: "bestseller", label: "Bán chạy nhất" },
  { value: "rating", label: "Đánh giá cao nhất" }
];
