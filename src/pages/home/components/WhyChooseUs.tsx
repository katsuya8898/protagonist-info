
import { useEffect, useRef, useState } from 'react';

const WhyChooseUs = () => {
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

  const reasons = [
    {
      number: '01',
      title: '最低価格保証',
      description: '現地パートナーとの直接契約により、中間マージンを徹底的にカット。同じ内容で他社より高い場合は、ご相談ください。適正価格でのご提供をお約束します。',
      image: 'https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?w=800&h=600&fit=crop',
      tags: ['中間マージンカット', '他社比較OK'],
      accentColor: 'bg-sage-500',
      icon: 'ri-price-tag-3-line',
    },
    {
      number: '02',
      title: '担当専任制',
      description: 'ご相談から帰国後まで、専任の担当者が一貫してサポート。あなたの目的や不安を深く理解し、最適なプランをご提案。いつでも気軽に相談できる安心感があります。',
      image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&h=600&fit=crop',
      tags: ['一貫サポート', 'いつでも相談可'],
      accentColor: 'bg-terracotta-400',
      icon: 'ri-user-heart-line',
    },
    {
      number: '03',
      title: '手数料完全無料',
      description: '留学サポートの手数料は一切いただきません。隠れた費用もゼロ。お支払いいただくのは、学校や宿泊施設への実費のみ。透明性の高い料金体系で安心です。',
      image: 'https://images.unsplash.com/photo-1633158829585-23ba8f7c8caf?w=800&h=600&fit=crop',
      tags: ['手数料0円', '隠れた費用なし'],
      accentColor: 'bg-slate-500',
      icon: 'ri-hand-coin-line',
    },
  ];

  return (
    <section ref={sectionRef} className="relative py-28 bg-gradient-to-b from-beige-50 via-sand-100/50 to-beige-50 overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent"></div>
        <div className="absolute -top-40 -left-40 w-80 h-80 bg-sage-500/5 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-terracotta-400/5 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-20">
          <div
            className={`transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            <span className="inline-flex items-center gap-2 bg-sage-500/5 border border-sage-500/20 rounded-full px-5 py-2 mb-6">
              <span className="w-1.5 h-1.5 bg-sage-500 rounded-full animate-pulse"></span>
              <span className="text-xs tracking-widest text-sage-600 font-medium uppercase">
                Why Choose Us
              </span>
            </span>
          </div>
          <div
            className={`transition-all duration-700 delay-100 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              選ばれる3つの理由
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              PROTAGONIST.が多くの方に選ばれる理由をご紹介します
            </p>
          </div>
        </div>

        {/* Reasons Grid */}
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {reasons.map((reason, index) => (
              <div
                key={reason.number}
                className={`group relative transition-all duration-700 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
                }`}
                style={{ transitionDelay: `${200 + index * 150}ms` }}
              >
                {/* Card Container */}
                <div className="relative h-full bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-gray-100">
                  {/* Image Section */}
                  <div className="relative h-64 overflow-hidden">
                    <img
                      src={reason.image}
                      alt={reason.title}
                      className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 brightness-95"
                    />
                    
                    {/* Subtle Bottom Fade */}
                    <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-white/80 to-transparent"></div>
                    
                    {/* Number Badge - Floating Style */}
                    <div className="absolute -bottom-6 left-8">
                      <div className={`w-14 h-14 ${reason.accentColor} rounded-2xl flex items-center justify-center shadow-xl transform group-hover:scale-110 transition-transform duration-300`}>
                        <span className="text-xl font-bold text-white">{reason.number}</span>
                      </div>
                    </div>
                  </div>

                  {/* Content Section */}
                  <div className="p-8 pt-10">
                    {/* Icon & Title */}
                    <div className="flex items-start gap-4 mb-4">
                      <div className={`w-12 h-12 ${reason.accentColor} rounded-xl flex items-center justify-center flex-shrink-0`}>
                        <i className={`${reason.icon} text-xl text-white`}></i>
                      </div>
                      <h3 className="text-xl font-bold text-gray-900 leading-tight pt-2">
                        {reason.title}
                      </h3>
                    </div>

                    <p className="text-gray-600 leading-relaxed mb-6 text-sm">
                      {reason.description}
                    </p>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-2">
                      {reason.tags.map((tag) => (
                        <span
                          key={tag}
                          className="inline-flex items-center gap-1.5 bg-gray-50 text-gray-700 px-3 py-1.5 rounded-lg text-xs font-medium border border-gray-200"
                        >
                          <i className="ri-check-line text-sage-500 text-sm"></i>
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Accent Line */}
                  <div className={`absolute bottom-0 left-0 right-0 h-1 ${reason.accentColor} transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left`}></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <div
          className={`mt-20 text-center transition-all duration-700 delay-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="inline-flex flex-col sm:flex-row items-center gap-4 bg-gradient-to-r from-sage-500/5 via-terracotta-400/5 to-sage-500/5 rounded-2xl p-8 border border-sage-500/10">
            <div className="text-left">
              <h4 className="text-lg font-bold text-gray-900 mb-1">
                まずは無料相談から
              </h4>
              <p className="text-sm text-gray-600">
                あなたに最適なプランをご提案します
              </p>
            </div>
            <a
              href="https://lin.ee/oEhBlzd"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-3 bg-gradient-to-r from-sage-500 to-sage-600 text-white px-8 py-4 rounded-full font-semibold hover:shadow-xl hover:shadow-sage-500/30 transition-all hover:scale-105 whitespace-nowrap cursor-pointer"
            >
              <i className="ri-line-fill text-xl"></i>
              <span>LINE で相談する</span>
              <i className="ri-arrow-right-line opacity-0 -ml-2 group-hover:opacity-100 group-hover:ml-0 transition-all"></i>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
