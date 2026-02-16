import React from 'react';

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-gray-900 font-sans">
      {/* Header */}
      <header className="bg-orange-600 text-white p-6 shadow-md">
        <div className="container mx-auto flex justify-between items-center">
          <h1 className="text-3xl font-bold flex items-center gap-2">
            <span>🏠</span> 믿음직한 공인중개사
          </h1>
          <nav>
            <ul className="flex space-x-6 text-lg">
              <li><a href="#" className="hover:underline">홈</a></li>
              <li><a href="#" className="hover:underline">매물정보</a></li>
              <li><a href="#" className="hover:underline">상담문의</a></li>
            </ul>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-orange-50 py-20 px-6">
        <div className="container mx-auto text-center">
          <h2 className="text-5xl font-extrabold text-orange-600 mb-6 leading-tight">
            당신의 꿈의 집을 찾는 <br /> 가장 정직한 동반자
          </h2>
          <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto">
            정확한 정보와 성실한 서비스로 <br /> 최상의 부동산 거래 경험을 제공합니다.
          </p>
          <button className="bg-orange-600 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-orange-700 transition duration-300">
            지금 매물 확인하기
          </button>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-white">
        <div className="container mx-auto grid grid-cols-1 md:grid-cols-3 gap-12 px-6">
          <div className="text-center p-8 border border-gray-100 rounded-xl shadow-sm hover:shadow-md transition">
            <div className="text-4xl mb-4">📍</div>
            <h3 className="text-2xl font-bold mb-4">최적의 위치</h3>
            <p className="text-gray-500">역세권부터 숲세권까지, 원하는 위치의 매물을 정확히 분석해 드립니다.</p>
          </div>
          <div className="text-center p-8 border border-gray-100 rounded-xl shadow-sm hover:shadow-md transition">
            <div className="text-4xl mb-4">🤝</div>
            <h3 className="text-2xl font-bold mb-4">정직한 중개</h3>
            <p className="text-gray-500">투명한 거래를 통해 고객님의 소중한 자산을 안전하게 지켜드립니다.</p>
          </div>
          <div className="text-center p-8 border border-gray-100 rounded-xl shadow-sm hover:shadow-md transition">
            <div className="text-4xl mb-4">📱</div>
            <h3 className="text-2xl font-bold mb-4">빠른 상담</h3>
            <p className="text-gray-500">24시간 언제든 문의주시면 전문가가 친절하게 안내해 드립니다.</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 px-6 text-center">
        <p className="mb-4 text-gray-400">© 2026 믿음직한 공인중개사. All rights reserved.</p>
        <p className="text-sm text-gray-500">서울특별시 강남구 테헤란로 | 대표: 홍길동 | 전화: 02-1234-5678</p>
      </footer>
    </div>
  );
}
