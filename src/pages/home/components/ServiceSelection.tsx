const ServiceSelection = () => {
  return (
    <section id="services" className="py-28 bg-gradient-to-b from-sand-100 via-sand-50 to-beige-50 relative overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-sage-500/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-terracotta-400/5 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <span className="inline-block text-sage-500 text-sm font-semibold tracking-widest uppercase mb-4">
            Our Services
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            あなたに合った留学先を選ぶ
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            それぞれの魅力を比較して、理想の留学を見つけましょう
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-10 max-w-6xl mx-auto">
          {/* Bali Card */}
          <div className="group relative">
            {/* Glow Effect */}
            <div className="absolute -inset-1 bg-gradient-to-r from-sage-500/30 to-sage-400/30 rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            
            <div className="relative bg-white rounded-3xl shadow-xl overflow-hidden hover:shadow-2xl transition-all duration-500">
              {/* Image */}
              <div className="relative h-80 overflow-hidden">
                <img
                  src="https://static.readdy.ai/image/981a8c8a6036ca02d524b31dac52c569/7834c5736654c22aa6d8891d4a5d88c5.jpeg"
                  alt="バリ島留学"
                  className="w-full h-full object-cover object-top transform group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>
                
                {/* Location Badge */}
                <div className="absolute top-6 left-6 bg-white/95 backdrop-blur-sm px-4 py-2 rounded-full shadow-lg">
                  <div className="flex items-center gap-2">
                    <i className="ri-map-pin-line text-sage-500"></i>
                    <span className="text-sm font-semibold text-gray-800">インドネシア</span>
                  </div>
                </div>
                
                {/* Price Badge */}
                <div className="absolute top-6 right-6 bg-sage-500 text-white px-4 py-2 rounded-full shadow-lg">
                  <span className="text-sm font-bold">月25万円〜</span>
                </div>
                
                {/* Title on Image */}
                <div className="absolute bottom-6 left-6 right-6">
                  <h3 className="text-3xl font-bold text-white mb-2 drop-shadow-lg">バリ島留学</h3>
                  <p className="text-white/90 text-sm">リゾート地で学ぶマンツーマン英語レッスン</p>
                </div>
              </div>
              
              {/* Content */}
              <div className="p-8">
                <ul className="space-y-4 mb-8">
                  <li className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-sage-500/10 rounded-xl flex items-center justify-center flex-shrink-0">
                      <i className="ri-user-voice-line text-xl text-sage-500"></i>
                    </div>
                    <div>
                      <span className="font-semibold text-gray-900">マンツーマン英語レッスン</span>
                      <p className="text-sm text-gray-500 mt-1">自分のペースで効率的に学習</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-sage-500/10 rounded-xl flex items-center justify-center flex-shrink-0">
                      <i className="ri-leaf-line text-xl text-sage-500"></i>
                    </div>
                    <div>
                      <span className="font-semibold text-gray-900">自然豊かな環境</span>
                      <p className="text-sm text-gray-500 mt-1">緑に囲まれた癒しの空間で過ごす</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-sage-500/10 rounded-xl flex items-center justify-center flex-shrink-0">
                      <i className="ri-computer-line text-xl text-sage-500"></i>
                    </div>
                    <div>
                      <span className="font-semibold text-gray-900">ワーケーション・長期滞在に最適</span>
                      <p className="text-sm text-gray-500 mt-1">リモートワークとの両立も可能</p>
                    </div>
                  </li>
                </ul>
                
                <a
                  href="https://www.protagonist-ryugaku.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group/btn flex items-center justify-center gap-3 w-full bg-gradient-to-r from-sage-500 to-sage-600 text-white px-8 py-4 rounded-2xl font-semibold hover:shadow-lg hover:shadow-sage-500/30 transition-all whitespace-nowrap cursor-pointer"
                >
                  <span>詳細を見る</span>
                  <i className="ri-arrow-right-line text-lg group-hover/btn:translate-x-1 transition-transform"></i>
                </a>
              </div>
            </div>
          </div>

          {/* Cebu Card */}
          <div className="group relative">
            {/* Glow Effect */}
            <div className="absolute -inset-1 bg-gradient-to-r from-terracotta-400/30 to-slate-400/30 rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            
            <div className="relative bg-white rounded-3xl shadow-xl overflow-hidden hover:shadow-2xl transition-all duration-500">
              {/* Image */}
              <div className="relative h-80 overflow-hidden">
                <img
                  src="https://static.readdy.ai/image/981a8c8a6036ca02d524b31dac52c569/866399e26891e702a6b6a43452df85fd.jpeg"
                  alt="セブ島留学"
                  className="w-full h-full object-cover object-top transform group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>
                
                {/* Location Badge */}
                <div className="absolute top-6 left-6 bg-white/95 backdrop-blur-sm px-4 py-2 rounded-full shadow-lg">
                  <div className="flex items-center gap-2">
                    <i className="ri-map-pin-line text-terracotta-400"></i>
                    <span className="text-sm font-semibold text-gray-800">フィリピン</span>
                  </div>
                </div>
                
                {/* Price Badge */}
                <div className="absolute top-6 right-6 bg-terracotta-400 text-white px-4 py-2 rounded-full shadow-lg">
                  <span className="text-sm font-bold">月15万円〜</span>
                </div>
                
                {/* Title on Image */}
                <div className="absolute bottom-6 left-6 right-6">
                  <h3 className="text-3xl font-bold text-white mb-2 drop-shadow-lg">セブ島留学</h3>
                  <p className="text-white/90 text-sm">マンツーマンで集中英語学習</p>
                </div>
              </div>
              
              {/* Content */}
              <div className="p-8">
                <ul className="space-y-4 mb-8">
                  <li className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-terracotta-400/10 rounded-xl flex items-center justify-center flex-shrink-0">
                      <i className="ri-user-voice-line text-xl text-terracotta-400"></i>
                    </div>
                    <div>
                      <span className="font-semibold text-gray-900">マンツーマン英語レッスン</span>
                      <p className="text-sm text-gray-500 mt-1">自分のペースで効率的に学習</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-terracotta-400/10 rounded-xl flex items-center justify-center flex-shrink-0">
                      <i className="ri-rocket-line text-xl text-terracotta-400"></i>
                    </div>
                    <div>
                      <span className="font-semibold text-gray-900">短期集中で英語力アップ</span>
                      <p className="text-sm text-gray-500 mt-1">1週間からの短期留学も可能</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-terracotta-400/10 rounded-xl flex items-center justify-center flex-shrink-0">
                      <i className="ri-wallet-line text-xl text-terracotta-400"></i>
                    </div>
                    <div>
                      <span className="font-semibold text-gray-900">日本から近く、費用も抑えられる</span>
                      <p className="text-sm text-gray-500 mt-1">コスパ抜群の留学先</p>
                    </div>
                  </li>
                </ul>
                
                <a
                  href="https://lin.ee/oEhBlzd"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group/btn flex items-center justify-center gap-3 w-full bg-slate-500 text-white px-8 py-4 rounded-2xl font-semibold hover:bg-slate-600 transition-all whitespace-nowrap cursor-pointer"
                >
                  <i className="ri-line-fill text-lg"></i>
                  <span>無料相談する</span>
                  <i className="ri-arrow-right-line opacity-0 -ml-2 group-hover/btn:opacity-100 group-hover/btn:ml-0 transition-all"></i>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServiceSelection;
