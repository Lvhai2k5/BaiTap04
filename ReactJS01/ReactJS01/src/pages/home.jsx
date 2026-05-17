import { Link } from 'react-router-dom';

const HomePage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-slate-100 to-sky-100">
      <div className="max-w-7xl mx-auto px-4 py-10">
        <section className="grid gap-10 lg:grid-cols-[1.3fr_1fr] items-center">
          <div className="space-y-6">
            <p className="inline-flex items-center gap-2 rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-700">
              🌟 Cửa hàng trực tuyến đẹp - đơn giản - tin cậy
            </p>
            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900">
              Mua sắm thông minh, nhận ưu đãi mỗi ngày
            </h1>
            <p className="max-w-2xl text-lg leading-8 text-slate-700">
              Khám phá sản phẩm mới nhất, hàng bán chạy và chương trình khuyến mãi hot ngay hôm nay. Giao hàng nhanh, trả góp dễ dàng và chăm sóc khách hàng tận tâm.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                to="/register"
                className="inline-flex items-center justify-center rounded-full bg-blue-600 px-8 py-3 text-base font-semibold text-white shadow-lg shadow-blue-200 transition hover:bg-blue-700"
              >
                Tạo tài khoản ngay
              </Link>
              <Link
                to="/login"
                className="inline-flex items-center justify-center rounded-full border border-blue-600 bg-white px-8 py-3 text-base font-semibold text-blue-700 transition hover:bg-blue-50"
              >
                Đăng nhập
              </Link>
            </div>
          </div>

          <div className="rounded-[2rem] bg-white p-6 shadow-2xl shadow-slate-200">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-3xl bg-gradient-to-br from-blue-600 to-sky-500 p-6 text-white">
                <p className="text-sm uppercase tracking-[0.18em] font-semibold opacity-90">Ưu đãi</p>
                <p className="mt-4 text-3xl font-bold">Giảm đến 50%</p>
                <p className="mt-2 text-sm leading-6 text-blue-100">Cho khách hàng mới và sản phẩm chọn lọc.</p>
              </div>
              <div className="rounded-3xl bg-slate-100 p-6">
                <p className="text-sm uppercase tracking-[0.18em] font-semibold text-slate-500">Bán chạy</p>
                <p className="mt-4 text-3xl font-bold text-slate-900">Sản phẩm HOT</p>
                <p className="mt-2 text-sm leading-6 text-slate-600">Được khách hàng tin dùng nhiều nhất.</p>
              </div>
              <div className="rounded-3xl bg-slate-100 p-6">
                <p className="text-sm uppercase tracking-[0.18em] font-semibold text-slate-500">Giao hàng</p>
                <p className="mt-4 text-3xl font-bold text-slate-900">Nhanh chóng</p>
                <p className="mt-2 text-sm leading-6 text-slate-600">Giao hàng toàn quốc trong 1-3 ngày.</p>
              </div>
              <div className="rounded-3xl bg-gradient-to-br from-green-500 to-emerald-500 p-6 text-white">
                <p className="text-sm uppercase tracking-[0.18em] font-semibold opacity-90">An toàn</p>
                <p className="mt-4 text-3xl font-bold">Thanh toán linh hoạt</p>
                <p className="mt-2 text-sm leading-6 text-green-100">Hỗ trợ nhiều phương thức, bảo mật cao.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="mt-16 grid gap-8 lg:grid-cols-3">
          <div className="rounded-3xl bg-white p-8 shadow-xl">
            <h2 className="text-xl font-semibold text-slate-900">Tại sao nên chọn MyShop?</h2>
            <ul className="mt-6 space-y-4 text-slate-600">
              <li className="flex gap-3"><span>✅</span> Sản phẩm chính hãng, giá cạnh tranh.</li>
              <li className="flex gap-3"><span>✅</span> Hỗ trợ đổi trả nhanh chóng.</li>
              <li className="flex gap-3"><span>✅</span> Trải nghiệm mua sắm mượt mà, thân thiện.</li>
            </ul>
          </div>
          <div className="rounded-3xl bg-white p-8 shadow-xl">
            <h2 className="text-xl font-semibold text-slate-900">Ưu đãi hiện tại</h2>
            <div className="mt-6 space-y-4">
              <div className="rounded-3xl bg-blue-50 p-5">
                <p className="text-sm font-semibold text-blue-600">Khuyến mãi hot</p>
                <p className="mt-2 text-lg font-bold text-slate-900">Mua 1 tặng 1</p>
              </div>
              <div className="rounded-3xl bg-slate-50 p-5">
                <p className="text-sm font-semibold text-slate-500">Freeship</p>
                <p className="mt-2 text-lg font-bold text-slate-900">Đơn từ 500k</p>
              </div>
            </div>
          </div>
          <div className="rounded-3xl bg-white p-8 shadow-xl">
            <h2 className="text-xl font-semibold text-slate-900">Khách hàng nói gì?</h2>
            <div className="mt-6 space-y-4 text-slate-600">
              <p className="rounded-3xl bg-slate-50 p-5">“Dịch vụ tốt, giao hàng nhanh, sản phẩm đẹp và đúng mô tả.”</p>
              <p className="rounded-3xl bg-slate-50 p-5">“Mua online mà cảm giác như tới cửa hàng thật sự.”</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default HomePage;