
import { useEffect, useRef, useState } from 'react';

const AboutSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.15 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const features = [
    {
      icon: 'ri-heart-pulse-line',
      title: '寄り添うサポート',
      desc: 'あなたの不安や目的に合わせて、一人ひとりに丁寧に向き合います',
      color: 'from-primary/80 to-teal-400',
      bgColor: 'bg-primary/10',
      textColor: 'text-primary',
    },
    {
      icon: 'ri-compass-3-line',
      title: '最適なプラン提案',
      desc: '予算・期間・目標に合わせたオーダーメイドの留学プランをご提案',
      color: 'from-amber-500 to-orange-400',
      bgColor: 'bg-amber-500/10',
      textColor: 'text-amber-600',
    },
    {
      icon: 'ri-sparkling-line',
      title: '実体験を資産に',
      desc: '現地での体験すべてが、あなたの人生を豊かにする財産になります',
      color: 'from-rose-500 to-pink-400',
      bgColor: 'bg-rose-500/10',
      textColor: 'text-rose-500',
    },
  ];

  return (
    <section ref={sectionRef} className="relative py-20 overflow-hidden bg-beige-100">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          {/* Two Column Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            
            {/* Left: Portrait Image */}
            <div
              className={`relative transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'
              }`}
            >
              <div className="relative aspect-[3/4] max-w-md mx-auto lg:mx-0">
                {/* Main Image */}
                <div className="relative w-full h-full rounded-3xl overflow-hidden shadow-2xl">
                  <img
                    src="https://static.readdy.ai/image/981a8c8a6036ca02d524b31dac52c569/b49b54e9d1240c43f8a74724b35e3d46.jpeg"
                    alt="バリ島の美しい風景"
                    className="w-full h-full object-cover object-center"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent"></div>
                </div>
                
                {/* Decorative Elements */}
                <div className="absolute -top-4 -right-4 w-24 h-24 bg-primary/10 rounded-full blur-2xl"></div>
                <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-amber-500/10 rounded-full blur-2xl"></div>
                
                {/* Floating Badge */}
                <div className="absolute -bottom-4 -right-4 bg-white rounded-2xl shadow-xl p-4 border border-gray-100">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center">
                      <i className="ri-map-pin-line text-lg text-primary"></i>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">Destination</p>
                      <p className="text-sm font-bold text-gray-900">Bali, Indonesia</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Content */}
            <div className="text-center lg:text-left">
              {/* Label */}
              <div
                className={`transition-all duration-700 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
                }`}
              >
                <span className="inline-flex items-center gap-2 bg-primary/5 border border-primary/20 rounded-full px-5 py-2 mb-6">
                  <span className="w-1.5 h-1.5 bg-primary rounded-full animate-pulse"></span>
                  <span className="text-xs tracking-widest text-primary font-medium uppercase">
                    About Us
                  </span>
                </span>
              </div>

              {/* Main Heading */}
              <div
                className={`transition-all duration-700 delay-100 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
                }`}
              >
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6 leading-tight">
                  PROTAGONIST.について
                </h2>
              </div>

              {/* Philosophy Quote */}
              <div
                className={`transition-all duration-700 delay-200 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
                }`}
              >
                <div className="relative inline-block mb-6">
                  <span className="absolute -top-4 -left-4 text-5xl text-primary/30 font-serif leading-none select-none">
                    &ldquo;
                  </span>
                  <p className="text-xl md:text-2xl font-bold text-gray-900 leading-relaxed px-2">
                    <span className="text-primary">人生の主人公は自分</span>
                  </p>
                  <span className="absolute -bottom-2 -right-2 text-5xl text-primary/30 font-serif leading-none select-none rotate-180">
                    &ldquo;
                  </span>
                </div>
                <p className="text-base md:text-lg text-gray-600 leading-relaxed">
                  という想いから生まれた留学サポートです。
                </p>
              </div>

              {/* Divider */}
              <div
                className={`flex items-center justify-center lg:justify-start gap-3 my-8 transition-all duration-700 delay-300 ${
                  isVisible ? 'opacity-100 scale-x-100' : 'opacity-0 scale-x-0'
                }`}
              >
                <div className="h-px w-16 bg-gradient-to-r from-transparent to-primary/50"></div>
                <div className="w-2 h-2 rounded-full bg-primary/60"></div>
                <div className="h-px w-16 bg-gradient-to-l from-transparent to-primary/50"></div>
              </div>

              {/* Description Paragraphs */}
              <div className="space-y-4">
                <p
                  className={`text-sm md:text-base text-gray-600 leading-relaxed transition-all duration-700 delay-[400ms] ${
                    isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                  }`}
                >
                  便利な時代になったけれど、人生を変えるのは画面の中じゃなく、あなたの
                  <span className="font-bold text-gray-900">&ldquo;実体験&rdquo;</span>。
                </p>
                <p
                  className={`text-sm md:text-base text-gray-600 leading-relaxed transition-all duration-700 delay-[500ms] ${
                    isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                  }`}
                >
                  留学を通じて現地で見る景色、
                  <span className="font-bold text-gray-900">5感で感じるすべて</span>があなたの資産に変わります。
                </p>
                <p
                  className={`text-sm md:text-base text-gray-600 leading-relaxed transition-all duration-700 delay-[600ms] ${
                    isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                  }`}
                >
                  あなたの目的や不安に寄り添いながら
                  <span className="font-bold text-gray-900">最適なプランを一緒に考えます。</span>
                </p>
              </div>
            </div>
          </div>

          {/* Feature Cards */}
          <div className="mt-20">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {features.map((feature, index) => (
                <div
                  key={feature.title}
                  className={`group relative bg-white rounded-2xl p-8 shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-500 hover:-translate-y-2 ${
                    isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                  }`}
                  style={{ transitionDelay: `${700 + index * 150}ms` }}
                >
                  {/* Gradient top accent */}
                  <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${feature.color} rounded-t-2xl`}></div>

                  {/* Icon */}
                  <div className={`w-14 h-14 ${feature.bgColor} rounded-2xl flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300`}>
                    <i className={`${feature.icon} text-2xl ${feature.textColor}`}></i>
                  </div>

                  {/* Text */}
                  <h3 className="text-lg font-bold text-gray-900 mb-3">{feature.title}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">{feature.desc}</p>

                  {/* Decorative corner */}
                  <div className={`absolute bottom-4 right-4 w-8 h-8 ${feature.bgColor} rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center`}>
                    <i className={`ri-arrow-right-up-line text-sm ${feature.textColor}`}></i>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
