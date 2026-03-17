import { useEffect, useState } from 'react';
import Header from '../../components/feature/Header';
import Footer from '../../components/feature/Footer';

const ServicesPage = () => {
  const [activeTab, setActiveTab] = useState<'bali' | 'cebu'>('bali');

  useEffect(() => {
    document.title = 'サービス一覧 | PROTAGONIST. バリ島・セブ島留学';
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', 'PROTAGONIST.の留学プログラム一覧。バリ島留学とセブ島留学、それぞれの特徴や魅力をご紹介します。');
    }
  }, []);

  return (
    <div className="min-h-screen bg-sand-50">
      <Header />
      <main>
        {/* Hero Section */}
        <section className="relative pt-32 pb-20 overflow-hidden bg-gradient-to-b from-beige-50 to-sand-100">
          <div className="absolute inset-0 grid grid-cols-2">
            {/* Bali - 1/2 width */}
            <div className="relative group">
              <img
                src="https://readdy.ai/api/search-image?query=Stunning%20Bali%20Indonesia%20tropical%20paradise%20landscape%20with%20ancient%20stone%20temple%20architecture%2C%20lush%20green%20rice%20terraces%20cascading%20down%20hillsides%2C%20traditional%20Balinese%20Hindu%20temple%20gates%20and%20statues%2C%20misty%20jungle%20mountains%20in%20background%2C%20golden%20sunset%20light%20filtering%20through%20palm%20trees%2C%20dramatic%20cinematic%20travel%20photography%2C%20ultra%20high%20definition%20professional%20quality%20with%20rich%20vibrant%20colors%20and%20perfect%20composition&width=1200&height=600&seq=services-bali-hero-001&orientation=landscape"
                alt="バリ島"
                className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/40 to-black/20"></div>
              <div className="absolute bottom-12 left-12 text-white">
                <span className="text-5xl mb-3 block">🇮🇩</span>
                <span className="text-3xl font-bold tracking-wide">Bali</span>
                <p className="text-white/80 text-sm mt-2">癒しとリゾート</p>
              </div>
            </div>
            
            {/* Cebu - 1/2 width */}
            <div className="relative group">
              <img
                src="https://readdy.ai/api/search-image?query=Breathtaking%20Cebu%20Philippines%20tropical%20beach%20paradise%20with%20crystal%20clear%20turquoise%20blue%20ocean%20water%2C%20pristine%20white%20sand%20beach%2C%20traditional%20Filipino%20bangka%20boats%20with%20colorful%20outriggers%20floating%20on%20transparent%20water%2C%20dramatic%20limestone%20cliffs%20and%20islands%20in%20distance%2C%20palm%20trees%20swaying%2C%20bright%20sunny%20day%20with%20perfect%20blue%20sky%2C%20aerial%20drone%20perspective%2C%20ultra%20high%20quality%20professional%20travel%20photography%20with%20vibrant%20saturated%20colors&width=1200&height=600&seq=services-cebu-hero-002&orientation=landscape"
                alt="セブ島"
                className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-l from-black/60 via-black/40 to-black/20"></div>
              <div className="absolute bottom-12 right-12 text-white text-right">
                <span className="text-5xl mb-3 block">🇵🇭</span>
                <span className="text-3xl font-bold tracking-wide">Cebu</span>
                <p className="text-white/80 text-sm mt-2">英語とビーチ</p>
              </div>
            </div>
          </div>
          
          {/* Center Content */}
          <div className="relative z-10 text-center text-white">
            <span className="inline-block text-white/90 text-sm font-semibold tracking-widest uppercase mb-4 bg-white/10 backdrop-blur-md px-6 py-2 rounded-full border border-white/20">
              Study Abroad Programs
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 drop-shadow-2xl">留学プログラム</h1>
            <p className="text-lg md:text-xl text-white/95 drop-shadow-lg">あなたに最適な留学先を見つけましょう</p>
          </div>
          
          {/* Decorative Overlay */}
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-full bg-white/30"></div>
          </div>
        </section>

        {/* Bali Section - Enhanced */}
        <section className="py-28 bg-gradient-to-b from-beige-50 via-sand-50 to-sand-100 relative overflow-hidden">
          {/* Background Decorations */}
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute -top-40 -left-40 w-80 h-80 bg-sage-500/10 rounded-full blur-3xl"></div>
            <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-primary/10 rounded-full blur-3xl"></div>
          </div>
          
          <div className="container mx-auto px-6 relative z-10">
            {/* Section Header */}
            <div className="flex flex-col lg:flex-row items-center justify-between gap-6 mb-16">
              <div>
                <span className="inline-block text-sage-500 text-sm font-semibold tracking-widest uppercase mb-3">
                  Bali Island
                </span>
                <div className="flex items-center gap-4">
                  <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
                    バリ島留学
                  </h2>
                  <img 
                    src="https://flagcdn.com/w80/id.png" 
                    alt="インドネシア国旗" 
                    className="w-10 h-7 object-cover rounded shadow-sm"
                  />
                </div>
              </div>
              <a
                href="https://www.protagonist-ryugaku.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 bg-gradient-to-r from-sage-500 to-sage-600 text-white px-8 py-4 rounded-full font-semibold hover:shadow-xl hover:shadow-sage-500/30 transition-all hover:scale-105 whitespace-nowrap cursor-pointer"
              >
                <span>無料相談する</span>
                <i className="ri-arrow-right-line"></i>
              </a>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {/* Content - Left Column */}
              <div className="flex flex-col h-full">
                <p className="text-lg text-gray-700 mb-8 leading-relaxed">
                  リゾート地として世界中から愛されるバリ島。美しい自然に囲まれながら、<strong>マンツーマンの英語レッスン</strong>でしっかり学び、放課後や週末にはサーフィン・寺院巡り・カフェ巡りなど<strong>バリ島ならではの体験</strong>も満喫。勉強も遊びも妥協しない、欲張りな留学を実現できます。
                </p>

                {/* Features */}
                <div className="mb-8">
                  <h3 className="text-xl font-bold text-gray-900 mb-5 flex items-center gap-3">
                    <div className="w-10 h-10 bg-sage-100 rounded-xl flex items-center justify-center">
                      <i className="ri-star-line text-sage-500 text-xl"></i>
                    </div>
                    特徴
                  </h3>
                  <div className="grid grid-cols-2 gap-3">
                    {[
                      { icon: 'ri-user-voice-line', text: 'マンツーマン英語レッスン' },
                      { icon: 'ri-leaf-line', text: '自然豊かな環境で学習' },
                      { icon: 'ri-surf-board-line', text: '放課後はサーフィン・観光も' },
                      { icon: 'ri-computer-line', text: 'ワーケーションに最適' },
                    ].map((item, index) => (
                      <div key={index} className="group flex items-center gap-3 bg-white rounded-xl p-3 shadow-sm border border-gray-100 hover:shadow-md hover:border-sage-200 transition-all">
                        <div className="w-9 h-9 bg-sage-50 rounded-lg flex items-center justify-center group-hover:bg-sage-100 transition-colors flex-shrink-0">
                          <i className={`${item.icon} text-sage-500 text-lg`}></i>
                        </div>
                        <span className="text-gray-700 font-medium text-sm">{item.text}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Partner Schools */}
                <div className="mb-8">
                  <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                    <i className="ri-building-line text-sage-500"></i>
                    提携校（例）
                  </h3>
                  
                  {/* Partner School Images */}
                  <div className="grid grid-cols-3 gap-3 mb-3">
                    <div className="relative group rounded-xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-md transition-all">
                      <img 
                        src="https://static.readdy.ai/image/981a8c8a6036ca02d524b31dac52c569/518fc14e9ea169b3f4889722b91bfefd.jpeg"
                        alt="バリバリイングリッシュ"
                        className="w-full h-24 object-cover object-top"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                      <span className="absolute bottom-2 left-2 right-2 text-white text-xs font-medium text-center">バリバリイングリッシュ</span>
                    </div>
                    <div className="relative group rounded-xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-md transition-all">
                      <img 
                        src="https://static.readdy.ai/image/981a8c8a6036ca02d524b31dac52c569/71878a384509cdf6a44cd917db8a9b3e.jpeg"
                        alt="バリリンガル"
                        className="w-full h-24 object-cover object-top"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                      <span className="absolute bottom-2 left-2 right-2 text-white text-xs font-medium text-center">バリリンガル</span>
                    </div>
                    <div className="relative group rounded-xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-md transition-all">
                      <img 
                        src="https://static.readdy.ai/image/981a8c8a6036ca02d524b31dac52c569/4969de2856b500a8fd094656074994e1.jpeg"
                        alt="SIKI BALI"
                        className="w-full h-28 object-cover object-top"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                      <span className="absolute bottom-2 left-2 right-2 text-white text-xs font-medium text-center">SIKI BALI</span>
                    </div>
                  </div>
                  
                  <p className="text-xs text-gray-500">※一部掲載。詳細は無料相談でご案内します。</p>
                </div>

                {/* Target Audience */}
                <div className="mb-8">
                  <h3 className="text-xl font-bold text-gray-900 mb-5 flex items-center gap-3">
                    <div className="w-10 h-10 bg-sage-100 rounded-xl flex items-center justify-center">
                      <i className="ri-user-heart-line text-sage-500 text-xl"></i>
                    </div>
                    こんな方におすすめ
                  </h3>
                  <div className="space-y-3">
                    {[
                      'しっかり英語を学びつつ、海外体験も楽しみたい',
                      'リモートワークしながら海外生活を体験したい',
                      '心身のリフレッシュと英語学習を両立したい',
                    ].map((text, index) => (
                      <div key={index} className="flex items-start gap-3 group">
                        <div className="w-6 h-6 bg-sage-500 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 group-hover:scale-110 transition-transform">
                          <i className="ri-check-line text-white text-sm"></i>
                        </div>
                        <span className="text-gray-700">{text}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Included Services */}
                <div className="bg-gradient-to-br from-sage-50 to-white rounded-2xl p-6 border border-sage-100 mt-auto">
                  <h3 className="text-xl font-bold text-gray-900 mb-5 flex items-center gap-3">
                    <div className="w-10 h-10 bg-sage-100 rounded-xl flex items-center justify-center">
                      <i className="ri-checkbox-circle-line text-sage-500 text-xl"></i>
                    </div>
                    含まれるサービス
                  </h3>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {[
                      { icon: 'ri-user-voice-line', text: 'マンツーマンレッスン' },
                      { icon: 'ri-home-4-line', text: '宿泊施設' },
                      { icon: 'ri-restaurant-line', text: '食事付き' },
                      { icon: 'ri-car-line', text: '空港送迎' },
                      { icon: 'ri-customer-service-line', text: '現地サポート' },
                      { icon: 'ri-wifi-line', text: 'Wi-Fi完備' },
                    ].map((item, index) => (
                      <div key={index} className="flex items-center gap-2">
                        <i className={`${item.icon} text-sage-500`}></i>
                        <span className="text-gray-700 text-sm">{item.text}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Images - Right Column */}
              <div className="flex flex-col h-full space-y-5">
                <div className="relative group">
                  <div className="absolute -inset-3 bg-gradient-to-br from-sage-500/20 to-primary/20 rounded-3xl blur-xl opacity-60 group-hover:opacity-80 transition-opacity"></div>
                  <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                    <img
                      src="https://static.readdy.ai/image/981a8c8a6036ca02d524b31dac52c569/335fd5e8022b3218189b74c09c6a3bc7.png"
                      alt="バリ島ヨガ"
                      className="w-full h-64 object-cover object-top transform group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent"></div>
                    <div className="absolute bottom-4 left-4 bg-white/95 backdrop-blur-sm rounded-lg px-4 py-2">
                      <span className="text-sm font-semibold text-gray-900">マンツーマン英語レッスン</span>
                    </div>
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-5">
                  <div className="relative group">
                    <div className="absolute -inset-2 bg-sage-500/20 rounded-2xl blur-lg opacity-0 group-hover:opacity-60 transition-opacity"></div>
                    <div className="relative rounded-xl overflow-hidden shadow-lg">
                      <img
                        src="https://static.readdy.ai/image/981a8c8a6036ca02d524b31dac52c569/1558af76d6b00513fa761a9873c1d5b3.jpeg"
                        alt="バリ島カフェ"
                        className="w-full h-36 object-cover object-top transform group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute bottom-3 left-3 bg-white/95 backdrop-blur-sm rounded-md px-3 py-1">
                        <span className="text-xs font-medium text-gray-900">カフェワーク</span>
                      </div>
                    </div>
                  </div>
                  <div className="relative group">
                    <div className="absolute -inset-2 bg-sage-500/20 rounded-2xl blur-lg opacity-0 group-hover:opacity-60 transition-opacity"></div>
                    <div className="relative rounded-xl overflow-hidden shadow-lg">
                      <img
                        src="https://images.unsplash.com/photo-1582719508461-905c673771fd?w=400&h=300&fit=crop"
                        alt="バリ島宿泊施設"
                        className="w-full h-36 object-cover object-top transform group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute bottom-3 left-3 bg-white/95 backdrop-blur-sm rounded-md px-3 py-1">
                        <span className="text-xs font-medium text-gray-900">宿泊施設</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Bali Gallery */}
                <div className="grid grid-cols-3 gap-3">
                  <div className="relative group rounded-xl overflow-hidden">
                    <img
                      src="https://static.readdy.ai/image/981a8c8a6036ca02d524b31dac52c569/6038e6d0947d35413523ed19bfc54432.jpeg"
                      alt="バリ島寺院"
                      className="w-full h-24 object-cover transform group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors"></div>
                  </div>
                  <div className="relative group rounded-xl overflow-hidden">
                    <img
                      src="https://static.readdy.ai/image/981a8c8a6036ca02d524b31dac52c569/8769d27b4a0d0dbdb312bef8439d6596.jpeg"
                      alt="バリ島ライステラス"
                      className="w-full h-24 object-cover transform group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors"></div>
                  </div>
                  <div className="relative group rounded-xl overflow-hidden">
                    <img
                      src="https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?w=200&h=150&fit=crop"
                      alt="バリ島サンセット"
                      className="w-full h-24 object-cover transform group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors"></div>
                  </div>
                </div>
                
                {/* CTA Card */}
                <div className="bg-gradient-to-br from-sage-500 to-sage-600 rounded-2xl p-6 text-white relative overflow-hidden mt-auto flex-grow flex flex-col justify-center">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl"></div>
                  <div className="relative z-10">
                    <h4 className="text-xl font-bold mb-3">バリ島留学に興味がありますか？</h4>
                    <p className="text-white/90 text-sm mb-5">詳しいプログラム内容や料金は専用ページでご確認いただけます</p>
                    <a
                      href="https://www.protagonist-ryugaku.com/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 bg-white text-sage-600 px-6 py-3 rounded-full font-semibold hover:bg-gray-50 transition-all hover:scale-105 whitespace-nowrap cursor-pointer"
                    >
                      <span>詳細ページへ</span>
                      <i className="ri-external-link-line"></i>
                    </a>
                    <p className="text-white/70 text-xs mt-3">料金・滞在・授業内容をまとめて確認できます</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Bali Model Schedule Section */}
        <section className="py-16 bg-white relative overflow-hidden">
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute -top-32 -right-32 w-96 h-96 bg-sage-500/5 rounded-full blur-3xl"></div>
            <div className="absolute -bottom-32 -left-32 w-80 h-80 bg-terracotta-400/5 rounded-full blur-3xl"></div>
          </div>

          <div className="container mx-auto px-6 relative z-10">
            {/* Header */}
            <div className="flex items-end justify-between mb-10">
              <div>
                <span className="inline-block text-sage-500 text-xs font-semibold tracking-widest uppercase mb-2">
                  Model Schedule
                </span>
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                  バリ島留学　モデルスケジュール
                </h2>
              </div>
            </div>

            <div className="grid lg:grid-cols-5 gap-8 items-start">

              {/* Left: Schedule Table */}
              <div className="lg:col-span-3">
                {/* Course Label */}
                <div className="mb-4">
                  <span className="inline-block bg-sage-100 text-sage-700 text-sm font-bold px-4 py-1.5 rounded-full">マンツーマンコース</span>
                </div>

                {/* Table Header */}
                <div className="grid grid-cols-2 text-white text-xs font-semibold tracking-wider uppercase rounded-t-xl overflow-hidden" style={{backgroundColor: '#5a8a6a'}}>
                  <div className="px-4 py-3 text-center">時間</div>
                  <div className="px-4 py-3 text-center">内容</div>
                </div>

                {/* Table Rows */}
                <div className="border border-gray-200 rounded-b-xl overflow-hidden shadow-sm">
                  {[
                    { time: '07:00 〜 08:00', content: '朝食',              type: 'meal' },
                    { time: '08:00 〜 08:50', content: 'マンツーマン授業',   type: 'man' },
                    { time: '09:00 〜 09:50', content: 'マンツーマン授業',   type: 'man' },
                    { time: '10:00 〜 10:50', content: 'マンツーマン授業',   type: 'man-highlight' },
                    { time: '11:00 〜 11:50', content: 'フリータイム',       type: 'free' },
                    { time: '11:50 〜 13:00', content: '昼食',              type: 'meal' },
                    { time: '13:00 〜 13:50', content: 'マンツーマン授業',   type: 'man' },
                    { time: '14:00 〜 14:50', content: 'マンツーマン授業',   type: 'man' },
                    { time: '15:00 〜 15:50', content: 'フリータイム',       type: 'free' },
                    { time: '16:00 〜 18:00', content: 'カフェ・観光・サーフィンなど', type: 'activity' },
                    { time: '18:00 〜 19:00', content: '夕食',              type: 'meal' },
                  ].map((row, index) => {
                    const rowBg: Record<string, string> = {
                      meal:          'bg-sage-50',
                      man:           'bg-white',
                      'man-highlight': 'bg-sage-100',
                      free:          'bg-white',
                      activity:      'bg-amber-50',
                    };
                    const timeCls: Record<string, string> = {
                      meal:          'text-sage-700 font-semibold',
                      man:           'text-gray-600',
                      'man-highlight': 'text-sage-800 font-bold',
                      free:          'text-gray-600',
                      activity:      'text-amber-700',
                    };
                    const bg = rowBg[row.type] ?? 'bg-white';
                    const tc = timeCls[row.type] ?? 'text-gray-600';

                    return (
                      <div key={index} className={`grid grid-cols-2 border-b last:border-b-0 ${bg} hover:brightness-95 transition-all`}>
                        <div className={`px-4 py-3 flex items-center justify-center text-sm tabular-nums border-r border-gray-200 ${tc}`}>
                          {row.time}
                        </div>
                        <div className={`px-4 py-3 flex items-center justify-center text-sm font-medium ${
                          row.type === 'meal' ? 'text-sage-700 font-semibold'
                          : row.type === 'activity' ? 'text-amber-700'
                          : 'text-gray-700'
                        }`}>
                          {row.content}
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Legend */}
                <div className="flex items-center gap-5 mt-4 flex-wrap">
                  {[
                    { color: 'bg-white border border-gray-300', label: 'マンツーマン授業' },
                    { color: 'bg-sage-100 border border-sage-200', label: 'フリータイム' },
                    { color: 'bg-amber-50 border border-amber-200', label: '課外活動' },
                    { color: 'bg-sage-50 border border-sage-200', label: '食事' },
                  ].map((l, i) => (
                    <div key={i} className="flex items-center gap-1.5">
                      <div className={`w-3 h-3 rounded-sm ${l.color}`}></div>
                      <span className="text-xs text-gray-500">{l.label}</span>
                    </div>
                  ))}
                </div>

                <p className="text-xs text-gray-400 mt-3">
                  ※学校・プラン・個人の選択により異なります。
                </p>
              </div>

              {/* Right: Weekend + Info */}
              <div className="lg:col-span-2 flex flex-col gap-5">

                {/* Info Badges */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-sage-50 border border-sage-100 rounded-xl p-4 text-center">
                    <p className="text-3xl font-bold text-sage-600">4〜6</p>
                    <p className="text-xs text-gray-500 mt-1">コマ / 日</p>
                  </div>
                  <div className="bg-sage-50 border border-sage-100 rounded-xl p-4 text-center">
                    <p className="text-3xl font-bold text-sage-600">50</p>
                    <p className="text-xs text-gray-500 mt-1">分 / コマ</p>
                  </div>
                </div>

                {/* Weekend Section */}
                <div className="bg-gray-900 rounded-2xl overflow-hidden">
                  <div className="relative h-32">
                    <img
                      src="https://readdy.ai/api/search-image?query=Beautiful%20Bali%20Indonesia%20tropical%20landscape%20lush%20green%20rice%20terraces%20ancient%20temple%20sunset%20golden%20light%20palm%20trees%20serene%20peaceful%20scenery%20vibrant%20colors%20paradise&width=600&height=300&seq=bali-weekend-bg-schedule-002&orientation=landscape"
                      alt="週末のバリ島"
                      className="w-full h-full object-cover opacity-60"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/40 to-transparent"></div>
                    <div className="absolute bottom-3 left-4">
                      <p className="text-white/60 text-xs font-semibold tracking-widest uppercase">Weekend</p>
                      <h3 className="text-white text-lg font-bold">週末の過ごし方</h3>
                    </div>
                  </div>

                  <div className="p-4 grid grid-cols-2 gap-3">
                    {[
                      { icon: 'ri-surf-board-line',   title: 'サーフィン',     desc: 'クタ・チャングーで体験' },
                      { icon: 'ri-ancient-gate-line', title: '寺院巡り',       desc: 'タナロット・ウルワツ' },
                      { icon: 'ri-cup-line',          title: 'カフェ巡り',     desc: 'おしゃれカフェを満喫' },
                      { icon: 'ri-landscape-line',    title: '棚田・自然',     desc: 'テガラランを散策' },
                    ].map((item, index) => (
                      <div key={index} className="bg-white/10 rounded-xl p-3 hover:bg-white/15 transition-colors cursor-pointer">
                        <div className="w-7 h-7 flex items-center justify-center mb-2">
                          <i className={`${item.icon} text-white text-base`}></i>
                        </div>
                        <p className="text-white text-xs font-bold">{item.title}</p>
                        <p className="text-white/50 text-xs mt-0.5 leading-tight">{item.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* CTA */}
                <a
                  href="https://www.protagonist-ryugaku.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between bg-sage-500 hover:bg-sage-600 text-white px-5 py-4 rounded-xl font-semibold transition-all hover:shadow-lg hover:shadow-sage-500/30 cursor-pointer group"
                >
                  <span className="text-sm">バリ島留学の詳細を見る</span>
                  <i className="ri-arrow-right-line group-hover:translate-x-1 transition-transform"></i>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* School Features Section - Bali */}
        <section className="py-28 bg-gradient-to-b from-white via-sage-50/30 to-sand-50 relative overflow-hidden">
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent"></div>
            <div className="absolute -top-40 -right-40 w-80 h-80 bg-sage-500/10 rounded-full blur-3xl"></div>
            <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-primary/10 rounded-full blur-3xl"></div>
          </div>

          <div className="container mx-auto px-6 relative z-10">
            <div className="text-center mb-16">
              <span className="inline-block text-sage-500 text-sm font-semibold tracking-widest uppercase mb-4">
                Bali Partner Schools
              </span>
              <div className="flex items-center justify-center gap-4 mb-4">
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                  バリ島 提携校の特徴
                </h2>
                <img
                  src="https://flagcdn.com/w80/id.png"
                  alt="インドネシア国旗"
                  className="w-10 h-7 object-cover rounded shadow-sm"
                />
              </div>
              <p className="text-gray-600 max-w-2xl mx-auto">
                バリ島の提携校はそれぞれ個性豊か。あなたの目的やスタイルに合った学校を選べます
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {/* バリバリイングリッシュ */}
              <div className="group bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100 hover:shadow-xl hover:border-sage-200 transition-all">
                <div className="relative h-48 overflow-hidden">
                  <img
                    src="https://static.readdy.ai/image/981a8c8a6036ca02d524b31dac52c569/518fc14e9ea169b3f4889722b91bfefd.jpeg"
                    alt="バリバリイングリッシュ"
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                  <div className="absolute bottom-4 left-4">
                    <span className="bg-sage-500 text-white text-xs font-semibold px-3 py-1 rounded-full">人気No.1</span>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">バリバリイングリッシュ</h3>
                  <p className="text-sm text-gray-500 mb-4">Bali Bali English</p>
                  <p className="text-gray-600 text-sm mb-5 leading-relaxed">
                    バリ島で最も人気の語学学校。マンツーマンレッスンを中心に、バリ島の自然を活かした学習環境が魅力。
                  </p>
                  <div className="space-y-3 mb-6">
                    {[
                      { icon: 'ri-map-pin-line', text: 'クタ・チャングーエリア' },
                      { icon: 'ri-user-voice-line', text: 'マンツーマン中心' },
                      { icon: 'ri-leaf-line', text: '自然豊かな環境' },
                      { icon: 'ri-surf-board-line', text: '放課後サーフィン可' },
                      { icon: 'ri-shield-check-line', text: '日本人スタッフ常駐' },
                    ].map((item, index) => (
                      <div key={index} className="flex items-center gap-2 text-sm text-gray-700">
                        <i className={`${item.icon} text-sage-500`}></i>
                        <span>{item.text}</span>
                      </div>
                    ))}
                  </div>
                  <div className="pt-4 border-t border-gray-100">
                    <div className="flex items-center justify-end">
                      <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">初心者〜上級者</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* バリリンガル */}
              <div className="group bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100 hover:shadow-xl hover:border-sage-200 transition-all">
                <div className="relative h-48 overflow-hidden">
                  <img
                    src="https://static.readdy.ai/image/981a8c8a6036ca02d524b31dac52c569/71878a384509cdf6a44cd917db8a9b3e.jpeg"
                    alt="バリリンガル"
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                  <div className="absolute bottom-4 left-4">
                    <span className="bg-terracotta-400 text-white text-xs font-semibold px-3 py-1 rounded-full">ワーケーション</span>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">バリリンガル</h3>
                  <p className="text-sm text-gray-500 mb-4">Barilingual</p>
                  <p className="text-gray-600 text-sm mb-5 leading-relaxed">
                    リモートワーケや社会人に人気。コワーキングスペース併設で、仕事と英語学習を両立できる。
                  </p>
                  <div className="space-y-3 mb-6">
                    {[
                      { icon: 'ri-map-pin-line', text: 'チャングーエリア' },
                      { icon: 'ri-computer-line', text: 'コワーキング併設' },
                      { icon: 'ri-user-voice-line', text: 'マンツーマン中心' },
                      { icon: 'ri-wifi-line', text: '高速Wi-Fi完備' },
                      { icon: 'ri-briefcase-line', text: 'ワーケーションに最適' },
                    ].map((item, index) => (
                      <div key={index} className="flex items-center gap-2 text-sm text-gray-700">
                        <i className={`${item.icon} text-sage-500`}></i>
                        <span>{item.text}</span>
                      </div>
                    ))}
                  </div>
                  <div className="pt-4 border-t border-gray-100">
                    <div className="flex items-center justify-end">
                      <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">中級者〜上級者</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* SIKI BALI */}
              <div className="group bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100 hover:shadow-xl hover:border-sage-200 transition-all">
                <div className="relative h-48 overflow-hidden">
                  <img
                    src="https://static.readdy.ai/image/981a8c8a6036ca02d524b31dac52c569/4969de2856b500a8fd094656074994e1.jpeg"
                    alt="SIKI BALI"
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                  <div className="absolute bottom-4 left-4">
                    <span className="bg-primary text-white text-xs font-semibold px-3 py-1 rounded-full">リゾート感</span>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">SIKI BALI</h3>
                  <p className="text-sm text-gray-500 mb-4">シキバリ</p>
                  <p className="text-gray-600 text-sm mb-5 leading-relaxed">
                    バリ島らしいリゾート感あふれる環境で学べる学校。プール付き施設で、勉強もリフレッシュも充実。
                  </p>
                  <div className="space-y-3 mb-6">
                    {[
                      { icon: 'ri-map-pin-line', text: 'ウブド・スミニャック' },
                      { icon: 'ri-sun-line', text: 'プール付きリゾート施設' },
                      { icon: 'ri-user-voice-line', text: 'マンツーマン中心' },
                      { icon: 'ri-ancient-gate-line', text: '文化体験プログラム' },
                      { icon: 'ri-heart-line', text: 'ヨガ・瞑想も体験可' },
                    ].map((item, index) => (
                      <div key={index} className="flex items-center gap-2 text-sm text-gray-700">
                        <i className={`${item.icon} text-sage-500`}></i>
                        <span>{item.text}</span>
                      </div>
                    ))}
                  </div>
                  <div className="pt-4 border-t border-gray-100">
                    <div className="flex items-center justify-end">
                      <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">全レベル対応</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="text-center mt-12">
              <a
                href="https://www.protagonist-ryugaku.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-sage-500 text-white px-8 py-4 rounded-full font-semibold hover:bg-sage-600 transition-all hover:scale-105 whitespace-nowrap cursor-pointer"
              >
                <span>バリ島留学の詳細を見る</span>
                <i className="ri-arrow-right-line"></i>
              </a>
            </div>
          </div>
        </section>

        {/* School Features Section - Cebu */}
        <section className="py-28 bg-gradient-to-b from-white via-slate-50 to-sand-50 relative overflow-hidden">
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent"></div>
            <div className="absolute -top-40 -right-40 w-80 h-80 bg-slate-500/10 rounded-full blur-3xl"></div>
            <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-cyan-400/10 rounded-full blur-3xl"></div>
          </div>
          
          <div className="container mx-auto px-6 relative z-10">
            {/* Section Header */}
            <div className="flex flex-col lg:flex-row items-center justify-between gap-6 mb-16">
              <div>
                <span className="inline-block text-sage-500 text-sm font-semibold tracking-widest uppercase mb-3">
                  Cebu Island
                </span>
                <div className="flex items-center gap-4">
                  <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
                    セブ島留学
                  </h2>
                  <img 
                    src="https://flagcdn.com/w80/ph.png" 
                    alt="フィリピン国旗" 
                    className="w-10 h-7 object-cover rounded shadow-sm"
                  />
                </div>
              </div>
              <a
                href="https://lin.ee/oEhBlzd"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 bg-gradient-to-r from-sage-500 to-sage-600 text-white px-8 py-4 rounded-full font-semibold hover:shadow-xl hover:shadow-sage-500/30 transition-all hover:scale-105 whitespace-nowrap cursor-pointer"
              >
                <i className="ri-line-fill text-xl"></i>
                <span>無料相談する</span>
                <i className="ri-arrow-right-line"></i>
              </a>
            </div>
            
            <div className="grid lg:grid-cols-2 gap-16 items-start">
              {/* Images */}
              <div className="order-2 lg:order-1 space-y-6">
                <div className="relative group">
                  <div className="absolute -inset-4 bg-gradient-to-br from-sage-500/20 to-terracotta-400/20 rounded-3xl blur-xl opacity-60 group-hover:opacity-80 transition-opacity"></div>
                  <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                    <img
                      src="https://static.readdy.ai/image/981a8c8a6036ca02d524b31dac52c569/288ef49fff0a12c097caa6f116f091ff.png"
                      alt="セブ島英語レッスン"
                      className="w-full h-72 object-cover object-top transform group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent"></div>
                    <div className="absolute bottom-4 left-4 bg-white/95 backdrop-blur-sm rounded-lg px-4 py-2">
                      <span className="text-sm font-semibold text-gray-900">マンツーマンレッスン</span>
                    </div>
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-6">
                  <div className="relative group">
                    <div className="absolute -inset-2 bg-sage-500/20 rounded-2xl blur-lg opacity-0 group-hover:opacity-60 transition-opacity"></div>
                    <div className="relative rounded-xl overflow-hidden shadow-lg">
                      <img
                        src="https://static.readdy.ai/image/981a8c8a6036ca02d524b31dac52c569/cd6f39b8f3fb670dae355d869a396b4e.jpeg"
                        alt="セブ島ビーチ"
                        className="w-full h-44 object-cover object-top transform group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute bottom-3 left-3 bg-white/95 backdrop-blur-sm rounded-md px-3 py-1">
                        <span className="text-xs font-medium text-gray-900">週末リゾート</span>
                      </div>
                    </div>
                  </div>
                  <div className="relative group">
                    <div className="absolute -inset-2 bg-sage-500/20 rounded-2xl blur-lg opacity-0 group-hover:opacity-60 transition-opacity"></div>
                    <div className="relative rounded-xl overflow-hidden shadow-lg">
                      <img
                        src="https://static.readdy.ai/image/981a8c8a6036ca02d524b31dac52c569/a07248e53025a2c03ff8409146da5e0a.jpeg"
                        alt="セブ島街並み"
                        className="w-full h-44 object-cover object-top transform group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute bottom-3 left-3 bg-white/95 backdrop-blur-sm rounded-md px-3 py-1">
                        <span className="text-xs font-medium text-gray-900">便利な都市生活</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Cebu Gallery */}
                <div className="grid grid-cols-4 gap-3">
                  <div className="relative group rounded-xl overflow-hidden">
                    <img
                      src="https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=200&h=150&fit=crop"
                      alt="セブ島ダイビング"
                      className="w-full h-20 object-cover transform group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors"></div>
                  </div>
                  <div className="relative group rounded-xl overflow-hidden">
                    <img
                      src="https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=200&h=150&fit=crop"
                      alt="セブ島アイランドホッピング"
                      className="w-full h-20 object-cover transform group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors"></div>
                  </div>
                  <div className="relative group rounded-xl overflow-hidden">
                    <img
                      src="https://images.unsplash.com/photo-1540202404-a2f29016b523?w=200&h=150&fit=crop"
                      alt="セブ島フード"
                      className="w-full h-20 object-cover transform group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors"></div>
                  </div>
                  <div className="relative group rounded-xl overflow-hidden">
                    <img
                      src="https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=200&h=150&fit=crop"
                      alt="セブ島サンセット"
                      className="w-full h-20 object-cover transform group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors"></div>
                  </div>
                </div>
                
                {/* CTA Card */}
                <div className="bg-gradient-to-br from-sage-500 to-sage-600 rounded-2xl p-8 text-white relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl"></div>
                  <div className="relative z-10">
                    <h4 className="text-xl font-bold mb-3">セブ島留学に興味がありますか？</h4>
                    <p className="text-white/90 text-sm mb-6">あなたに最適なプランをご提案します</p>
                    <a
                      href="https://lin.ee/oEhBlzd"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sage-600 font-semibold hover:text-sage-800 transition-colors cursor-pointer"
                    >
                      <i className="ri-line-fill text-lg"></i>
                      <span>無料相談する</span>
                    </a>
                    <p className="text-white/70 text-xs mt-3">コース比較・学習環境をまとめて確認できます</p>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="order-1 lg:order-2">
                <p className="text-lg text-gray-700 mb-10 leading-relaxed">
                  フィリピン・セブ島は、日本から近く、費用を抑えながら本格的な英語学習ができる人気の留学先。マンツーマンレッスンを中心とした集中プログラムで、短期間でも確実に英語力を伸ばせます。
                </p>

                {/* Features */}
                <div className="mb-10">
                  <h3 className="text-xl font-bold text-gray-900 mb-5 flex items-center gap-3">
                    <div className="w-10 h-10 bg-sage-100 rounded-xl flex items-center justify-center">
                      <i className="ri-star-line text-sage-500 text-xl"></i>
                    </div>
                    特徴
                  </h3>
                  <div className="grid sm:grid-cols-2 gap-4">
                    {[
                      { icon: 'ri-user-voice-line', text: '1日6〜8時間マンツーマン' },
                      { icon: 'ri-rocket-line', text: '短期集中で英語力向上' },
                      { icon: 'ri-money-dollar-circle-line', text: '費用を抑えた留学' },
                      { icon: 'ri-sun-line', text: '週末はビーチリゾート' },
                    ].map((item, index) => (
                      <div key={index} className="group flex items-center gap-3 bg-white rounded-xl p-4 shadow-sm border border-gray-100 hover:shadow-md hover:border-sage-200 transition-all">
                        <div className="w-10 h-10 bg-sage-50 rounded-lg flex items-center justify-center group-hover:bg-sage-100 transition-colors">
                          <i className={`${item.icon} text-sage-500 text-xl`}></i>
                        </div>
                        <span className="text-gray-700 font-medium">{item.text}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Partner Schools */}
                <div className="mb-10">
                  <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                    <i className="ri-building-line text-sage-500"></i>
                    提携校（例）
                  </h3>
                  
                  {/* Partner School Images */}
                  <div className="grid grid-cols-3 gap-4 mb-4">
                    <div className="relative group rounded-xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-md transition-all">
                      <img 
                        src="https://static.readdy.ai/image/981a8c8a6036ca02d524b31dac52c569/de82ee923847f6bb39937347bf116718.jpeg"
                        alt="SMEAG"
                        className="w-full h-28 object-cover object-top"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                      <span className="absolute bottom-2 left-2 right-2 text-white text-xs font-medium text-center">SMEAG</span>
                    </div>
                    <div className="relative group rounded-xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-md transition-all">
                      <img 
                        src="https://static.readdy.ai/image/981a8c8a6036ca02d524b31dac52c569/95ec578a7227a0497037d3ddad3dff49.jpeg"
                        alt="3D ACADEMY"
                        className="w-full h-28 object-cover object-top"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                      <span className="absolute bottom-2 left-2 right-2 text-white text-xs font-medium text-center">3D ACADEMY</span>
                    </div>
                    <div className="relative group rounded-xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-md transition-all">
                      <img 
                        src="https://static.readdy.ai/image/981a8c8a6036ca02d524b31dac52c569/296fa85267a0200488d1437df33bdd98.jpeg"
                        alt="CEBU BLUE OCEAN"
                        className="w-full h-28 object-cover object-top"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                      <span className="absolute bottom-2 left-2 right-2 text-white text-xs font-medium text-center">CEBU BLUE OCEAN</span>
                    </div>
                    <div className="relative group rounded-xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-md transition-all">
                      <img 
                        src="https://static.readdy.ai/image/981a8c8a6036ca02d524b31dac52c569/a2150b16d3c20b47ceaa714915e5093d.jpeg"
                        alt="TARGET"
                        className="w-full h-28 object-cover object-top"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                      <span className="absolute bottom-2 left-2 right-2 text-white text-xs font-medium text-center">TARGET</span>
                    </div>
                    <div className="relative group rounded-xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-md transition-all">
                      <img 
                        src="https://static.readdy.ai/image/981a8c8a6036ca02d524b31dac52c569/d72043b81e8f491053c6857970d1197d.jpeg"
                        alt="I.BREEZE"
                        className="w-full h-28 object-cover object-top"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                      <span className="absolute bottom-2 left-2 right-2 text-white text-xs font-medium text-center">I.BREEZE</span>
                    </div>
                  </div>
                  
                  <p className="text-xs text-gray-500">※一部掲載。詳細は無料相談でご案内します。</p>
                </div>

                {/* Target Audience */}
                <div className="mb-10">
                  <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-3">
                    <div className="w-10 h-10 bg-sage-100 rounded-xl flex items-center justify-center">
                      <i className="ri-user-heart-line text-sage-500 text-xl"></i>
                    </div>
                    こんな方におすすめ
                  </h3>
                  <div className="space-y-3">
                    {[
                      '短期間で集中的に英語力を伸ばしたい',
                      'マンツーマンレッスンを受けたい',
                      '費用を抑えて留学したい',
                      '日本から近い場所で学びたい',
                    ].map((text, index) => (
                      <div key={index} className="flex items-start gap-3 group">
                        <div className="w-6 h-6 bg-sage-500 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 group-hover:scale-110 transition-transform">
                          <i className="ri-check-line text-white text-sm"></i>
                        </div>
                        <span className="text-gray-700">{text}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Included Services */}
                <div className="bg-gradient-to-br from-sage-50 to-white rounded-2xl p-8 border border-sage-100">
                  <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-3">
                    <div className="w-10 h-10 bg-sage-100 rounded-xl flex items-center justify-center">
                      <i className="ri-checkbox-circle-line text-sage-500 text-xl"></i>
                    </div>
                    含まれるサービス
                  </h3>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                    {[
                      { icon: 'ri-user-voice-line', text: 'マンツーマンレッスン' },
                      { icon: 'ri-home-4-line', text: '宿泊施設' },
                      { icon: 'ri-restaurant-line', text: '食事付き' },
                      { icon: 'ri-car-line', text: '空港送迎' },
                      { icon: 'ri-customer-service-line', text: '現地サポート' },
                      { icon: 'ri-wifi-line', text: 'Wi-Fi完備' },
                    ].map((item, index) => (
                      <div key={index} className="flex items-center gap-2">
                        <i className={`${item.icon} text-sage-500`}></i>
                        <span className="text-gray-700 text-sm">{item.text}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Cebu Model Schedule Section */}
        <section className="py-16 bg-white relative overflow-hidden">
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute -top-32 -right-32 w-96 h-96 bg-slate-500/5 rounded-full blur-3xl"></div>
            <div className="absolute -bottom-32 -left-32 w-80 h-80 bg-cyan-400/5 rounded-full blur-3xl"></div>
          </div>

          <div className="container mx-auto px-6 relative z-10">
            {/* Header */}
            <div className="flex items-end justify-between mb-10">
              <div>
                <span className="inline-block text-slate-500 text-xs font-semibold tracking-widest uppercase mb-2">
                  Model Schedule
                </span>
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                  セブ島留学　モデルスケジュール
                </h2>
              </div>
            </div>

            <div className="grid lg:grid-cols-5 gap-8 items-start">

              {/* Left: Schedule Table */}
              <div className="lg:col-span-3">
                {/* Course Label */}
                <div className="mb-4">
                  <span className="inline-block bg-slate-100 text-slate-700 text-sm font-bold px-4 py-1.5 rounded-full">ESLコース（マンツーマン中心）</span>
                </div>

                {/* Table Header */}
                <div className="grid grid-cols-2 text-white text-xs font-semibold tracking-wider uppercase rounded-t-xl overflow-hidden" style={{backgroundColor: '#475569'}}>
                  <div className="px-4 py-3 text-center">時間</div>
                  <div className="px-4 py-3 text-center">内容</div>
                </div>

                {/* Table Rows */}
                <div className="border border-gray-200 rounded-b-xl overflow-hidden shadow-sm">
                  {[
                    { time: '07:00 〜 08:00', content: '朝食',                    type: 'meal' },
                    { time: '08:00 〜 08:50', content: 'マンツーマン授業',         type: 'man' },
                    { time: '09:00 〜 09:50', content: 'マンツーマン授業',         type: 'man' },
                    { time: '10:00 〜 10:50', content: 'マンツーマン授業',         type: 'man-highlight' },
                    { time: '11:00 〜 11:50', content: 'マンツーマン授業',         type: 'man' },
                    { time: '12:00 〜 13:00', content: '昼食',                    type: 'meal' },
                    { time: '13:00 〜 13:50', content: 'マンツーマン授業',         type: 'man' },
                    { time: '14:00 〜 14:50', content: 'マンツーマン授業',         type: 'man' },
                    { time: '15:00 〜 15:50', content: 'グループレッスン',         type: 'group' },
                    { time: '16:00 〜 16:50', content: 'グループレッスン',         type: 'group' },
                    { time: '17:00 〜 18:00', content: 'フリータイム・自習',       type: 'free' },
                    { time: '18:00 〜 19:00', content: '夕食',                    type: 'meal' },
                  ].map((row, index) => {
                    const rowBg: Record<string, string> = {
                      meal:           'bg-slate-50',
                      man:            'bg-white',
                      'man-highlight':'bg-slate-100',
                      group:          'bg-cyan-50',
                      free:           'bg-white',
                    };
                    const timeCls: Record<string, string> = {
                      meal:           'text-slate-700 font-semibold',
                      man:            'text-gray-600',
                      'man-highlight':'text-slate-800 font-bold',
                      group:          'text-cyan-700',
                      free:           'text-gray-500',
                    };
                    const bg = rowBg[row.type] ?? 'bg-white';
                    const tc = timeCls[row.type] ?? 'text-gray-600';

                    return (
                      <div key={index} className={`grid grid-cols-2 border-b last:border-b-0 ${bg} hover:brightness-95 transition-all`}>
                        <div className={`px-4 py-3 flex items-center justify-center text-sm tabular-nums border-r border-gray-200 ${tc}`}>
                          {row.time}
                        </div>
                        <div className={`px-4 py-3 flex items-center justify-center text-sm font-medium ${
                          row.type === 'meal' ? 'text-slate-700 font-semibold'
                          : row.type === 'group' ? 'text-cyan-700'
                          : row.type === 'free' ? 'text-gray-500'
                          : 'text-gray-700'
                        }`}>
                          {row.content}
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Legend */}
                <div className="flex items-center gap-5 mt-4 flex-wrap">
                  {[
                    { color: 'bg-white border border-gray-300',     label: 'マンツーマン授業' },
                    { color: 'bg-cyan-50 border border-cyan-200',   label: 'グループレッスン' },
                    { color: 'bg-slate-50 border border-slate-200', label: '食事' },
                    { color: 'bg-white border border-gray-200',     label: 'フリータイム' },
                  ].map((l, i) => (
                    <div key={i} className="flex items-center gap-1.5">
                      <div className={`w-3 h-3 rounded-sm ${l.color}`}></div>
                      <span className="text-xs text-gray-500">{l.label}</span>
                    </div>
                  ))}
                </div>

                <p className="text-xs text-gray-400 mt-3">
                  ※学校・プラン・個人の選択により異なります。
                </p>
              </div>

              {/* Right: Weekend + Info */}
              <div className="lg:col-span-2 flex flex-col gap-5">

                {/* Info Badges */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-slate-50 border border-slate-100 rounded-xl p-4 text-center">
                    <p className="text-3xl font-bold text-slate-600">6〜8</p>
                    <p className="text-xs text-gray-500 mt-1">コマ / 日</p>
                  </div>
                  <div className="bg-slate-50 border border-slate-100 rounded-xl p-4 text-center">
                    <p className="text-3xl font-bold text-slate-600">50</p>
                    <p className="text-xs text-gray-500 mt-1">分 / コマ</p>
                  </div>
                </div>

                {/* Weekend Section */}
                <div className="bg-gray-900 rounded-2xl overflow-hidden">
                  <div className="relative h-32">
                    <img
                      src="https://readdy.ai/api/search-image?query=Beautiful%20Cebu%20Philippines%20tropical%20beach%20crystal%20clear%20turquoise%20water%20white%20sand%20beach%20palm%20trees%20sunny%20day%20paradise%20island%20hopping%20colorful%20boats%20vibrant%20colors&width=600&height=300&seq=cebu-weekend-bg-schedule-001&orientation=landscape"
                      alt="週末のセブ島"
                      className="w-full h-full object-cover opacity-60"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/40 to-transparent"></div>
                    <div className="absolute bottom-3 left-4">
                      <p className="text-white/60 text-xs font-semibold tracking-widest uppercase">Weekend</p>
                      <h3 className="text-white text-lg font-bold">週末の過ごし方</h3>
                    </div>
                  </div>

                  <div className="p-4 grid grid-cols-2 gap-3">
                    {[
                      { icon: 'ri-ship-line',         title: 'アイランドホッピング', desc: 'マクタン島周辺を満喫' },
                      { icon: 'ri-anchor-line',        title: 'ダイビング',           desc: '透明度抜群の海で体験' },
                      { icon: 'ri-shopping-bag-line',  title: 'ショッピング',         desc: 'SMモールで買い物' },
                      { icon: 'ri-restaurant-2-line',  title: 'グルメ',               desc: 'ローカルフードを堪能' },
                    ].map((item, index) => (
                      <div key={index} className="bg-white/10 rounded-xl p-3 hover:bg-white/15 transition-colors cursor-pointer">
                        <div className="w-7 h-7 flex items-center justify-center mb-2">
                          <i className={`${item.icon} text-white text-base`}></i>
                        </div>
                        <p className="text-white text-xs font-bold">{item.title}</p>
                        <p className="text-white/50 text-xs mt-0.5 leading-tight">{item.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* CTA */}
                <a
                  href="https://lin.ee/oEhBlzd"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between bg-slate-500 hover:bg-slate-600 text-white px-5 py-4 rounded-xl font-semibold transition-all hover:shadow-lg hover:shadow-slate-500/30 cursor-pointer group"
                >
                  <span className="text-sm">セブ島留学の詳細を見る</span>
                  <i className="ri-arrow-right-line group-hover:translate-x-1 transition-transform"></i>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* School Features Section - Cebu */}
        <section className="py-28 bg-gradient-to-b from-white via-slate-50/30 to-sand-50 relative overflow-hidden">
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent"></div>
            <div className="absolute -top-40 -right-40 w-80 h-80 bg-slate-500/10 rounded-full blur-3xl"></div>
          </div>

          <div className="container mx-auto px-6 relative z-10">
            <div className="text-center mb-16">
              <span className="inline-block text-slate-500 text-sm font-semibold tracking-widest uppercase mb-4">
                Cebu Partner Schools
              </span>
              <div className="flex items-center justify-center gap-4 mb-4">
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                  セブ島 提携校の特徴
                </h2>
                <img 
                  src="https://flagcdn.com/w80/ph.png" 
                  alt="フィリピン国旗" 
                  className="w-10 h-7 object-cover rounded shadow-sm"
                />
              </div>
              <p className="text-gray-600 max-w-2xl mx-auto">
                それぞれの学校に特色があります。あなたの目的に合った学校をお選びください
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {/* SMEAG */}
              <div className="group bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100 hover:shadow-xl hover:border-slate-200 transition-all">
                <div className="relative h-48 overflow-hidden">
                  <img
                    src="https://static.readdy.ai/image/981a8c8a6036ca02d524b31dac52c569/de82ee923847f6bb39937347bf116718.jpeg"
                    alt="SMEAG"
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                  <div className="absolute bottom-4 left-4">
                    <span className="bg-slate-500 text-white text-xs font-semibold px-3 py-1 rounded-full">人気No.1</span>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">SMEAG</h3>
                  <p className="text-sm text-gray-500 mb-4">スミアグ</p>
                  <p className="text-gray-600 text-sm mb-5 leading-relaxed">
                    セブ島最大規模の語学学校。充実した施設と豊富なコースで、幅広いレベルに対応。
                  </p>
                  <div className="space-y-3 mb-6">
                    {[
                      { icon: 'ri-map-pin-line', text: 'マクタン島（空港近く）' },
                      { icon: 'ri-user-voice-line', text: 'マンツーマン中心' },
                      { icon: 'ri-building-2-line', text: '大規模・設備充実' },
                      { icon: 'ri-trophy-line', text: 'IELTS対策コースあり' },
                      { icon: 'ri-shield-check-line', text: '日本人スタッフ常駐' },
                    ].map((item, index) => (
                      <div key={index} className="flex items-center gap-2 text-sm text-gray-700">
                        <i className={`${item.icon} text-slate-500`}></i>
                        <span>{item.text}</span>
                      </div>
                    ))}
                  </div>
                  <div className="pt-4 border-t border-gray-100">
                    <div className="flex items-center justify-end">
                      <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">初心者〜上級者</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* 3D ACADEMY */}
              <div className="group bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100 hover:shadow-xl hover:border-slate-200 transition-all">
                <div className="relative h-48 overflow-hidden">
                  <img
                    src="https://static.readdy.ai/image/981a8c8a6036ca02d524b31dac52c569/95ec578a7227a0497037d3ddad3dff49.jpeg"
                    alt="3D ACADEMY"
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                  <div className="absolute bottom-4 left-4">
                    <span className="bg-cyan-600 text-white text-xs font-semibold px-3 py-1 rounded-full">集中コース</span>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">3D ACADEMY</h3>
                  <p className="text-sm text-gray-500 mb-4">スリーディーアカデミー</p>
                  <p className="text-gray-600 text-sm mb-5 leading-relaxed">
                    1日8コマのマンツーマンレッスンで短期集中型の英語学習が可能。コスパ抜群。
                  </p>
                  <div className="space-y-3 mb-6">
                    {[
                      { icon: 'ri-map-pin-line', text: 'セブシティ（中心部）' },
                      { icon: 'ri-time-line', text: '1日最大8コマ対応' },
                      { icon: 'ri-money-dollar-circle-line', text: 'コストパフォーマンス◎' },
                      { icon: 'ri-home-4-line', text: '宿泊施設併設' },
                      { icon: 'ri-rocket-line', text: '短期集中に最適' },
                    ].map((item, index) => (
                      <div key={index} className="flex items-center gap-2 text-sm text-gray-700">
                        <i className={`${item.icon} text-slate-500`}></i>
                        <span>{item.text}</span>
                      </div>
                    ))}
                  </div>
                  <div className="pt-4 border-t border-gray-100">
                    <div className="flex items-center justify-end">
                      <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">初心者〜中級者</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* CEBU BLUE OCEAN */}
              <div className="group bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100 hover:shadow-xl hover:border-slate-200 transition-all">
                <div className="relative h-48 overflow-hidden">
                  <img
                    src="https://static.readdy.ai/image/981a8c8a6036ca02d524b31dac52c569/296fa85267a0200488d1437df33bdd98.jpeg"
                    alt="CEBU BLUE OCEAN"
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                  <div className="absolute bottom-4 left-4">
                    <span className="bg-terracotta-400 text-white text-xs font-semibold px-3 py-1 rounded-full">リゾート感</span>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">CEBU BLUE OCEAN</h3>
                  <p className="text-sm text-gray-500 mb-4">セブブルーオーシャン</p>
                  <p className="text-gray-600 text-sm mb-5 leading-relaxed">
                    ビーチに近いリゾートエリアに位置。学習とリゾート体験を両立したい方に人気。
                  </p>
                  <div className="space-y-3 mb-6">
                    {[
                      { icon: 'ri-map-pin-line', text: 'マクタン島（ビーチ近く）' },
                      { icon: 'ri-sun-line', text: 'リゾート環境で学習' },
                      { icon: 'ri-user-voice-line', text: 'マンツーマン中心' },
                      { icon: 'ri-group-line', text: 'グループレッスンも充実' },
                      { icon: 'ri-anchor-line', text: '週末ダイビング・海遊び' },
                    ].map((item, index) => (
                      <div key={index} className="flex items-center gap-2 text-sm text-gray-700">
                        <i className={`${item.icon} text-slate-500`}></i>
                        <span>{item.text}</span>
                      </div>
                    ))}
                  </div>
                  <div className="pt-4 border-t border-gray-100">
                    <div className="flex items-center justify-end">
                      <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">全レベル対応</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Second Row: TARGET + I.BREEZE */}
            <div className="grid md:grid-cols-2 gap-8 max-w-3xl mx-auto mt-8">
              {/* TARGET */}
              <div className="group bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100 hover:shadow-xl hover:border-slate-200 transition-all">
                <div className="relative h-48 overflow-hidden">
                  <img
                    src="https://static.readdy.ai/image/981a8c8a6036ca02d524b31dac52c569/a2150b16d3c20b47ceaa714915e5093d.jpeg"
                    alt="TARGET"
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                  <div className="absolute bottom-4 left-4">
                    <span className="bg-slate-600 text-white text-xs font-semibold px-3 py-1 rounded-full">ビジネス英語</span>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">TARGET</h3>
                  <p className="text-sm text-gray-500 mb-4">ターゲット</p>
                  <p className="text-gray-600 text-sm mb-5 leading-relaxed">
                    ビジネス英語・TOEIC対策に強い学校。社会人や転職を考えている方に人気。
                  </p>
                  <div className="space-y-3 mb-6">
                    {[
                      { icon: 'ri-briefcase-line', text: 'ビジネス英語コース' },
                      { icon: 'ri-bar-chart-line', text: 'TOEIC対策に強い' },
                      { icon: 'ri-user-voice-line', text: 'マンツーマン中心' },
                      { icon: 'ri-team-line', text: '社会人・転職者に人気' },
                    ].map((item, index) => (
                      <div key={index} className="flex items-center gap-2 text-sm text-gray-700">
                        <i className={`${item.icon} text-slate-500`}></i>
                        <span>{item.text}</span>
                      </div>
                    ))}
                  </div>
                  <div className="pt-4 border-t border-gray-100">
                    <div className="flex items-center justify-end">
                      <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">中級者〜上級者</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* I.BREEZE */}
              <div className="group bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100 hover:shadow-xl hover:border-slate-200 transition-all">
                <div className="relative h-48 overflow-hidden">
                  <img
                    src="https://static.readdy.ai/image/981a8c8a6036ca02d524b31dac52c569/d72043b81e8f491053c6857970d1197d.jpeg"
                    alt="I.BREEZE"
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                  <div className="absolute bottom-4 left-4">
                    <span className="bg-cyan-500 text-white text-xs font-semibold px-3 py-1 rounded-full">アットホーム</span>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">I.BREEZE</h3>
                  <p className="text-sm text-gray-500 mb-4">アイブリーズ</p>
                  <p className="text-gray-600 text-sm mb-5 leading-relaxed">
                    小規模でアットホームな雰囲気。先生との距離が近く、初心者でも安心して学べる環境。
                  </p>
                  <div className="space-y-3 mb-6">
                    {[
                      { icon: 'ri-heart-line', text: 'アットホームな雰囲気' },
                      { icon: 'ri-user-smile-line', text: '初心者でも安心' },
                      { icon: 'ri-user-voice-line', text: 'マンツーマン中心' },
                      { icon: 'ri-home-4-line', text: '宿泊施設併設' },
                    ].map((item, index) => (
                      <div key={index} className="flex items-center gap-2 text-sm text-gray-700">
                        <i className={`${item.icon} text-slate-500`}></i>
                        <span>{item.text}</span>
                      </div>
                    ))}
                  </div>
                  <div className="pt-4 border-t border-gray-100">
                    <div className="flex items-center justify-end">
                      <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">初心者〜中級者</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="text-center mt-12">
              <a
                href="https://lin.ee/oEhBlzd"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-slate-500 text-white px-8 py-4 rounded-full font-semibold hover:bg-slate-600 transition-all hover:scale-105 whitespace-nowrap cursor-pointer"
              >
                <i className="ri-line-fill text-xl"></i>
                <span>セブ島留学の詳細を見る</span>
                <i className="ri-arrow-right-line"></i>
              </a>
            </div>
          </div>
        </section>

        {/* Comparison Section */}
        <section className="py-28 bg-gradient-to-b from-beige-50 via-sand-50 to-sand-100 relative overflow-hidden">
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-full bg-white/30"></div>
          </div>
          
          <div className="container mx-auto px-6 relative z-10">
            <div className="text-center mb-16">
              <span className="inline-block text-primary text-sm font-semibold tracking-widest uppercase mb-4">
                Comparison
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                どちらを選ぶ？
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                あなたの目的やライフスタイルに合わせて、最適な留学先をお選びください
              </p>
            </div>

            {/* Tab Switcher */}
            <div className="flex justify-center mb-12">
              <div className="bg-white rounded-full p-1 shadow-lg inline-flex">
                <button
                  onClick={() => setActiveTab('bali')}
                  className={`px-8 py-3 rounded-full font-semibold transition-all whitespace-nowrap cursor-pointer ${
                    activeTab === 'bali'
                      ? 'bg-sage-500 text-white'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  🇮🇩 バリ島
                </button>
                <button
                  onClick={() => setActiveTab('cebu')}
                  className={`px-8 py-3 rounded-full font-semibold transition-all whitespace-nowrap cursor-pointer ${
                    activeTab === 'cebu'
                      ? 'bg-slate-500 text-white'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  🇵🇭 セブ島
                </button>
              </div>
            </div>

            {/* Comparison Table */}
            <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-xl overflow-hidden">
              <div className="grid grid-cols-3 bg-gray-50 border-b">
                <div className="p-4 font-semibold text-gray-700">項目</div>
                <div className="p-4 font-semibold text-sage-600 text-center border-l">バリ島</div>
                <div className="p-4 font-semibold text-slate-600 text-center border-l">セブ島</div>
              </div>
              {[
                { item: '日本からの距離', bali: '約7時間', cebu: '約5時間' },
                { item: '費用目安（4週間）', bali: '25〜35万円', cebu: '15〜25万円' },
                { item: 'レッスン形式', bali: 'マンツーマン', cebu: 'マンツーマン' },
                { item: '1日のレッスン時間', bali: '4〜6時間', cebu: '6〜8時間' },
                { item: '環境', bali: 'リゾート・自然', cebu: '都市・ビーチ' },
                { item: 'おすすめの方', bali: 'ゆったり学びたい方', cebu: '短期集中したい方' },
                { item: 'ワーケーション', bali: '◎ 最適', cebu: '○ 可能' },
              ].map((row, index) => (
                <div key={index} className="grid grid-cols-3 border-b last:border-b-0 hover:bg-gray-50 transition-colors">
                  <div className="p-4 text-gray-700 font-medium">{row.item}</div>
                  <div className={`p-4 text-center border-l ${activeTab === 'bali' ? 'bg-sage-50' : ''}`}>{row.bali}</div>
                  <div className={`p-4 text-center border-l ${activeTab === 'cebu' ? 'bg-slate-50' : ''}`}>{row.cebu}</div>
                </div>
              ))}
            </div>
            
            <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto mt-12">
              {/* Bali Card */}
              <div className="group relative">
                <div className="absolute -inset-2 bg-gradient-to-br from-sage-500/20 to-primary/20 rounded-3xl blur-xl opacity-0 group-hover:opacity-60 transition-opacity"></div>
                <div className="relative bg-white rounded-2xl border border-gray-200 p-8 hover:border-sage-300 hover:shadow-xl transition-all">
                  <div className="flex items-center gap-4 mb-6">
                    <img 
                      src="https://flagcdn.com/w80/id.png" 
                      alt="インドネシア国旗" 
                      className="w-10 h-7 object-cover rounded shadow-sm"
                    />
                    <div>
                      <h3 className="text-2xl font-bold text-gray-900">バリ島留学</h3>
                      <span className="text-sage-600 text-sm font-medium">受付中</span>
                    </div>
                  </div>
                  <ul className="space-y-3 mb-8">
                    {[
                      'ゆったりとした環境で学びたい',
                      'マンツーマンで自分のペースで学びたい',
                      'リモートワークと両立したい',
                      '勉強も遊びも両方楽したい',
                    ].map((text, index) => (
                      <li key={index} className="flex items-center gap-3 text-gray-700">
                        <i className="ri-check-line text-sage-500"></i>
                        <span>{text}</span>
                      </li>
                    ))}
                  </ul>
                  <a
                    href="https://www.protagonist-ryugaku.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block w-full text-center bg-sage-500 text-white py-3 rounded-full font-semibold hover:bg-sage-600 transition-colors whitespace-nowrap cursor-pointer"
                  >
                    詳細を見る
                  </a>
                </div>
              </div>
              
              {/* Cebu Card */}
              <div className="group relative">
                <div className="absolute -inset-2 bg-gradient-to-br from-slate-500/20 to-terracotta-400/20 rounded-3xl blur-xl opacity-0 group-hover:opacity-60 transition-opacity"></div>
                <div className="relative bg-white rounded-2xl border border-gray-200 p-8 hover:border-slate-300 hover:shadow-xl transition-all">
                  <div className="flex items-center gap-4 mb-6">
                    <img 
                      src="https://flagcdn.com/w80/ph.png" 
                      alt="フィリピン国旗" 
                      className="w-10 h-7 object-cover rounded shadow-sm"
                    />
                    <div>
                      <h3 className="text-2xl font-bold text-gray-900">セブ島留学</h3>
                      <span className="text-slate-600 text-sm font-medium">受付中</span>
                    </div>
                  </div>
                  <ul className="space-y-3 mb-8">
                    {[
                      '短期集中で英語力を伸ばしたい',
                      'マンツーマンレッスンを受けたい',
                      '費用を抑えて留学したい',
                      '日本から近い場所で学びたい',
                    ].map((text, index) => (
                      <li key={index} className="flex items-center gap-3 text-gray-700">
                        <i className="ri-check-line text-slate-500"></i>
                        <span>{text}</span>
                      </li>
                    ))}
                  </ul>
                  <a
                    href="https://lin.ee/oEhBlzd"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block w-full text-center bg-slate-500 text-white py-3 rounded-full font-semibold hover:bg-slate-600 transition-colors whitespace-nowrap cursor-pointer"
                  >
                    無料相談する
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-24 bg-gradient-to-b from-sand-100 to-beige-50 relative overflow-hidden">
          <div className="container mx-auto px-6">
            <div className="text-center mb-16">
              <span className="inline-block text-primary text-sm font-semibold tracking-widest uppercase mb-4">
                FAQ
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                よくある質問
              </h2>
            </div>

            <div className="max-w-3xl mx-auto space-y-4">
              {[
                {
                  q: '英語が全く話せなくても大丈夫ですか？',
                  a: 'はい、大丈夫です！初心者の方多く参加されています。マンツーマンレッスンなので、あなたのレベルに合わせてカリキュラムを組みます。'
                },
                {
                  q: 'どのくらいの期間留学すればいいですか？',
                  a: '英語力向上を実感するには最低4週間以上の滞在をおすすめしています。4週間で基礎固め、8〜12週間でしっかりとした英語力の向上が期待できます。'
                },
                {
                  q: '費用の支払い方法は？',
                  a: '銀行振込のみの対応となります。お申し込み後、振込先の詳細をご案内いたします。'
                }
              ].map((faq, index) => (
                <details key={index} className="group bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                  <summary className="flex items-center justify-between p-6 cursor-pointer hover:bg-gray-50 transition-colors">
                    <span className="font-semibold text-gray-900 pr-4">{faq.q}</span>
                    <i className="ri-add-line text-xl text-gray-400 group-open:hidden"></i>
                    <i className="ri-subtract-line text-xl text-primary hidden group-open:block"></i>
                  </summary>
                  <div className="px-6 pb-6 text-gray-600">
                    {faq.a}
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="relative py-28 overflow-hidden">
          {/* Background Image */}
          <div className="absolute inset-0">
            <img
              src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1920&h=600&fit=crop"
              alt="背景"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-primary/90 via-primary/80 to-sage-600/80"></div>
          </div>
          
          {/* Decorative Elements */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden">
            <div className="absolute top-10 left-10 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
            <div className="absolute bottom-10 right-10 w-80 h-80 bg-cyan-400/20 rounded-full blur-3xl"></div>
          </div>
          
          <div className="relative z-10 container mx-auto px-6 text-center">
            <span className="inline-block text-white/80 text-sm font-semibold tracking-widest uppercase mb-4">
              Free Consultation
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6">
              どちらのプログラムが<br className="md:hidden" />あなたに合っているか<br />
              一緒に考えましょう
            </h2>
            <p className="text-lg text-white/90 mb-10 max-w-2xl mx-auto leading-relaxed">
              無料相談で、あなたの目的や予算に合わせた<br className="hidden md:block" />
              最適なプランをご提案します
            </p>
            <a
              href="https://lin.ee/oEhBlzd"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center space-x-3 bg-white text-primary px-12 py-5 rounded-full text-lg font-bold hover:bg-gray-50 transition-all hover:scale-105 shadow-2xl whitespace-nowrap cursor-pointer"
            >
              <i className="ri-line-fill text-2xl"></i>
              <span>LINE で無料相談</span>
              <i className="ri-arrow-right-line opacity-0 -ml-2 group-hover:opacity-100 group-hover:ml-0 transition-transform"></i>
            </a>
            
            {/* Stats */}
            <div className="flex items-center justify-center gap-8 md:gap-16 mt-14">
              {[
                { value: '手数料', label: '完全無料' },
                { value: '専任', label: '担当制' },
                { value: '最低価格', label: '保証' },
              ].map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="text-2xl md:text-3xl font-bold text-white mb-1">{stat.value}</div>
                  <div className="text-sm text-white/70">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default ServicesPage;
