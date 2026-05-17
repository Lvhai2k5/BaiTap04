import React, { useContext, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/auth.context';

const Header = () => {
  const navigate = useNavigate();
  const { auth, setAuth } = useContext(AuthContext);
  const [openMenu, setOpenMenu] = useState(false);

  const handleLogout = () => {
    localStorage.removeItem('access_token');
    setAuth({ isAuthenticated: false, user: { email: '', name: '' } });
    navigate('/');
  };

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between gap-4">
        <Link to="/" className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center text-lg font-bold">
            M
          </div>
          <div>
            <p className="text-sm text-gray-500 uppercase tracking-[0.2em]">MyShop</p>
            <p className="text-base font-semibold text-gray-800">Cửa hàng trực tuyến</p>
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-gray-600">
          <Link to="/" className="hover:text-blue-600 transition">Trang chủ</Link>
          <Link to="/search" className="hover:text-blue-600 transition">Sản phẩm</Link>
          <a href="#" className="hover:text-blue-600 transition">Tin tức</a>
          <a href="#" className="hover:text-blue-600 transition">Liên hệ</a>
        </nav>

        <div className="hidden md:flex items-center gap-3">
          {auth?.isAuthenticated ? (
            <div className="relative">
              <button
                type="button"
                onClick={() => setOpenMenu(!openMenu)}
                className="flex items-center gap-2 rounded-full border border-gray-200 bg-white px-4 py-2 text-sm font-semibold text-gray-700 shadow-sm hover:bg-gray-50"
              >
                <span>👤</span>
                <span className="truncate max-w-[140px]">{auth.user.name || auth.user.email}</span>
              </button>
              {openMenu && (
                <div className="absolute right-0 mt-2 w-44 rounded-xl border border-gray-200 bg-white shadow-lg">
                  <button
                    onClick={handleLogout}
                    className="w-full px-4 py-3 text-left text-sm text-red-600 hover:bg-gray-100"
                  >
                    Đăng xuất
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="flex items-center gap-3">
              <Link
                to="/login"
                className="rounded-full border border-blue-600 px-5 py-2 text-sm font-semibold text-blue-600 hover:bg-blue-50 transition"
              >
                Đăng nhập
              </Link>
              <Link
                to="/register"
                className="rounded-full bg-blue-600 px-5 py-2 text-sm font-semibold text-white hover:bg-blue-700 transition"
              >
                Đăng ký
              </Link>
            </div>
          )}
        </div>

        <button
          type="button"
          className="md:hidden rounded-full border border-gray-200 p-2 text-gray-700"
          onClick={() => setOpenMenu(!openMenu)}
        >
          ☰
        </button>
      </div>

      {openMenu && (
        <div className="md:hidden border-t border-gray-200 bg-white px-4 py-4">
          <div className="flex flex-col gap-3">
            <Link to="/" className="text-gray-700 hover:text-blue-600">Trang chủ</Link>
            <Link to="/search" className="text-gray-700 hover:text-blue-600">Sản phẩm</Link>
            <a href="#" className="text-gray-700 hover:text-blue-600">Tin tức</a>
            <a href="#" className="text-gray-700 hover:text-blue-600">Liên hệ</a>
          </div>
          <div className="mt-4 flex flex-col gap-3">
            {auth?.isAuthenticated ? (
              <button
                onClick={handleLogout}
                className="w-full rounded-full bg-red-500 px-4 py-2 text-sm font-semibold text-white hover:bg-red-600"
              >
                Đăng xuất
              </button>
            ) : (
              <>
                <Link
                  to="/login"
                  className="w-full rounded-full border border-blue-600 px-4 py-2 text-center text-sm font-semibold text-blue-600 hover:bg-blue-50"
                >
                  Đăng nhập
                </Link>
                <Link
                  to="/register"
                  className="w-full rounded-full bg-blue-600 px-4 py-2 text-center text-sm font-semibold text-white hover:bg-blue-700"
                >
                  Đăng ký
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;