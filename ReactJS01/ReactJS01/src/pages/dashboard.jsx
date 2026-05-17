import { useContext, useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../components/context/auth.context';
import { ProductContext } from '../components/context/product.context';
import PromotionCarousel from '../components/PromotionCarousel';
import ProductSection from '../components/ProductSection';

const UserDashboardPage = () => {
  const { auth, setAuth } = useContext(AuthContext);
  const { products, promotions } = useContext(ProductContext);
  const navigate = useNavigate();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const featuredProducts = products.filter((p) => p.featured);
  const latestProducts = [...products].sort((a, b) => b.id - a.id);
  const bestSellingProducts = [...products].sort((a, b) => b.sold - a.sold);
  const promotionProducts = products.filter((p) => p.tags && p.tags.includes('promotion'));

  const handleLogout = () => {
    setAuth({
      isAuthenticated: false,
      user: {
        email: '',
        name: ''
      }
    });
    navigate('/login');
  };

  useEffect(() => {
    if (!auth?.isAuthenticated) {
      navigate('/login');
    }
  }, [auth?.isAuthenticated, navigate]);

  if (!auth?.isAuthenticated) {
    return null;
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto flex flex-col gap-3 px-4 py-4 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-3">
            <Link to="/" className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-3xl bg-blue-600 text-xl font-bold text-white">M</div>
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.22em] text-blue-600">MyShop</p>
                <p className="text-sm text-slate-500">Dashboard người dùng</p>
              </div>
            </Link>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 md:justify-end">
            <Link
              to="/search"
              className="rounded-full border border-slate-200 bg-white px-5 py-2 text-sm font-semibold text-slate-700 shadow-sm hover:bg-slate-50"
            >
              Duyệt sản phẩm
            </Link>
            <div className="relative">
              <button
                type="button"
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-200"
              >
                <span>👤</span>
                <span className="truncate max-w-[140px]">{auth.user.name || auth.user.email}</span>
              </button>
              {isDropdownOpen && (
                <div className="absolute right-0 z-20 mt-2 w-44 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl">
                  <button
                    onClick={handleLogout}
                    className="w-full px-4 py-3 text-left text-sm font-semibold text-red-600 hover:bg-slate-100"
                  >
                    Đăng xuất
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      <main className="py-10">
        <div className="max-w-7xl mx-auto px-4 space-y-10">
          <section className="rounded-[2rem] bg-gradient-to-r from-sky-600 to-blue-700 px-8 py-12 text-white shadow-xl shadow-sky-200">
            <div className="grid gap-8 lg:grid-cols-[1.5fr_1fr] lg:items-center">
              <div>
                <p className="text-sm uppercase tracking-[0.3em] text-blue-100">Xin chào, {auth.user.name || auth.user.email}</p>
                <h1 className="mt-4 text-4xl font-bold sm:text-5xl">Trang chủ người dùng</h1>
                <p className="mt-4 max-w-2xl text-base leading-7 text-blue-100/90">
                  Xem nhanh sản phẩm mới, khuyến mãi và gợi ý đặc biệt dành riêng cho bạn.
                </p>
              </div>
              <div className="space-y-4 rounded-[1.5rem] bg-white/10 p-6">
                <div className="rounded-3xl bg-white/15 p-5">
                  <p className="text-sm text-blue-100">Tổng đơn hàng</p>
                  <p className="mt-3 text-3xl font-bold">45</p>
                </div>
                <div className="rounded-3xl bg-white/15 p-5">
                  <p className="text-sm text-blue-100">Ưu đãi</p>
                  <p className="mt-3 text-3xl font-bold">3 chương trình</p>
                </div>
              </div>
            </div>
          </section>

          <section className="grid gap-6 lg:grid-cols-3">
            <div className="rounded-3xl bg-white p-6 shadow-lg">
              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-slate-500">Sản phẩm nổi bật</p>
              <p className="mt-4 text-3xl font-bold text-slate-900">{featuredProducts.length}</p>
              <p className="mt-2 text-sm text-slate-500">Sản phẩm được đánh giá tốt và đáng chú ý.</p>
            </div>
            <div className="rounded-3xl bg-white p-6 shadow-lg">
              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-slate-500">Bán chạy nhất</p>
              <p className="mt-4 text-3xl font-bold text-slate-900">{bestSellingProducts.length}</p>
              <p className="mt-2 text-sm text-slate-500">Top sản phẩm được mua nhiều nhất.</p>
            </div>
            <div className="rounded-3xl bg-white p-6 shadow-lg">
              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-slate-500">Khuyến mãi</p>
              <p className="mt-4 text-3xl font-bold text-slate-900">{promotionProducts.length}</p>
              <p className="mt-2 text-sm text-slate-500">Ưu đãi hiện có cho khách hàng.</p>
            </div>
          </section>

          <section className="space-y-8">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.28em] text-blue-600">Sản phẩm nổi bật</p>
                <h2 className="mt-2 text-2xl font-bold text-slate-900">Gợi ý hôm nay</h2>
              </div>
              <Link
                to="/search"
                className="inline-flex items-center justify-center rounded-full bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-200 hover:bg-blue-700"
              >
                Xem thêm sản phẩm
              </Link>
            </div>
            <ProductSection title="🌟 Sản phẩm nổi bật" products={featuredProducts} showViewMore={false} />
          </section>

          <section className="space-y-8">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.28em] text-slate-500">Mua sắm hôm nay</p>
                <h2 className="mt-2 text-2xl font-bold text-slate-900">Khuyến mãi & gợi ý</h2>
              </div>
            </div>
            <PromotionCarousel promotions={promotions} />
          </section>
        </div>
      </main>
    </div>
  );
};

export default UserDashboardPage;
