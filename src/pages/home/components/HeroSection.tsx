
import React, { useEffect, useState } from 'react';

const HeroSection: React.FC = () => {
  const [isLoaded, setIsLoaded] = useState(false);

  // Safely set the loaded flag after the component mounts.
  // Wrapped in a try‑catch to avoid unexpected runtime errors.
  useEffect(() => {
    try {
      setIsLoaded(true);
    } catch (error) {
      console.error('Failed to set loaded state:', error);
    }
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Animated Background Image */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 animate-slow-zoom">
          <img
            src="https://readdy.ai/api/search-image?query=Breathtaking%20split%20view%20tropical%20paradise%20combining%20Bali%20rice%20terraces%20with%20lush%20green%20jungle%20mountains%20on%20one%20side%20and%20Cebu%20crystal%20clear%20turquoise%20ocean%20with%20white%20sand%20beach%20on%20other%20side%2C%20dramatic%20cinematic%20aerial%20drone%20photography%2C%20golden%20sunset%20hour%20with%20warm%20orange%20pink%20purple%20sky%20colors%2C%20palm%20trees%20silhouettes%2C%20luxury%20resort%20destination%20vibes%2C%20ultra%20high%20definition%20professional%20travel%20photography%20with%20perfect%20composition%20and%20vibrant%20saturated%20colors&width=1920&height=1080&seq=hero-bali-cebu-combined-003&orientation=landscape"
            alt="バリ島とセブ島の美しい風景"
            className="w-full h-full object-cover object-center"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-black/60"></div>
      </div>

      {/* Animated Decorative Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-64 h-64 bg-white/5 rounded-full blur-3xl animate-float-slow"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-sage-500/10 rounded-full blur-3xl animate-float-reverse"></div>
        <div className="absolute top-1/3 right-1/4 w-48 h-48 bg-terracotta-400/10 rounded-full blur-2xl animate-pulse-slow"></div>

        {/* Additional floating particles */}
        <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-white/30 rounded-full animate-float-particle"></div>
        <div className="absolute top-1/2 left-1/3 w-1.5 h-1.5 bg-white/20 rounded-full animate-float-particle-delay"></div>
        <div className="absolute bottom-1/3 right-1/3 w-2 h-2 bg-white/25 rounded-full animate-float-particle-slow"></div>
        <div className="absolute top-2/3 right-1/4 w-1 h-1 bg-white/30 rounded-full animate-float-particle"></div>
      </div>

      {/* Animated Light Rays */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-30">
        <div className="absolute -top-1/2 left-1/4 w-1 h-[200%] bg-gradient-to-b from-transparent via-white/20 to-transparent rotate-[20deg] animate-light-ray"></div>
        <div className="absolute -top-1/2 right-1/3 w-0.5 h-[200%] bg-gradient-to-b from-transparent via-white/15 to-transparent rotate-[-15deg] animate-light-ray-delay"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 text-center">
        <div className="max-w-4xl mx-auto">
          {/* Badge */}
          <div
            className={`inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-5 py-2 mb-8 transition-all duration-1000 ${
              isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'
            }`}
          >
            <span className="w-2 h-2 bg-sage-400 rounded-full animate-pulse"></span>
            <span className="text-xs md:text-sm tracking-widest text-white/90 font-medium uppercase">
              Bali & Cebu Study Abroad
            </span>
          </div>

          <h1
            className={`text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-5 leading-tight tracking-wide transition-all duration-1000 delay-200 ${
              isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            人生の主人公は、あなた自身
          </h1>

          <p
            className={`text-base md:text-lg text-white/90 mb-6 font-light tracking-wider leading-relaxed transition-all duration-1000 delay-300 ${
              isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            バリ島・セブ島で叶える、あなただけの留学体験
          </p>

          {/* Logo - 大きめに調整 */}
          <div
            className={`flex items-center justify-center mb-12 transition-all duration-1000 delay-400 ${
              isLoaded ? 'opacity-100 scale-100' : 'opacity-0 scale-90'
            }`}
          >
            <img
              src="https://static.readdy.ai/image/981a8c8a6036ca02d524b31dac52c569/cc6548edfc4d725ee84880db442965fa.png"
              alt="PROTAGONIST."
              className="h-24 md:h-32 lg:h-36 w-auto drop-shadow-2xl"
            />
          </div>

          {/* CTA Buttons */}
          <div
            className={`flex flex-col sm:flex-row items-center justify-center gap-4 transition-all duration-1000 delay-500 ${
              isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            <a
              href="https://lin.ee/oEhBlzd"
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-white text-gray-900 px-10 py-4 rounded-full text-sm font-semibold hover:bg-white/95 transition-all hover:scale-105 whitespace-nowrap flex items-center space-x-3 cursor-pointer shadow-2xl"
            >
              <i className="ri-line-fill text-xl text-[#06C755]"></i>
              <span>LINE で無料相談</span>
              <i className="ri-arrow-right-line text-lg opacity-0 -ml-2 group-hover:opacity-100 group-hover:ml-0 transition-all"></i>
            </a>
            <a
              href="#services"
              className="group border-2 border-white/60 text-white px-10 py-4 rounded-full text-sm font-medium hover:bg-white/10 hover:border-white transition-all hover:scale-105 whitespace-nowrap cursor-pointer backdrop-blur-sm"
            >
              サービスを見る
              <i className="ri-arrow-down-line ml-2 group-hover:translate-y-1 transition-transform inline-block"></i>
            </a>
          </div>

          {/* Trust Badges */}
          <div
            className={`flex items-center justify-center gap-6 mt-12 transition-all duration-1000 delay-700 ${
              isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            <div className="flex items-center gap-2 text-white/70 text-xs">
              <i className="ri-shield-check-line text-sage-400"></i>
              <span>手数料無料</span>
            </div>
            <div className="w-px h-4 bg-white/30"></div>
            <div className="flex items-center gap-2 text-white/70 text-xs">
              <i className="ri-user-heart-line text-sage-400"></i>
              <span>専任担当制</span>
            </div>
            <div className="w-px h-4 bg-white/30"></div>
            <div className="flex items-center gap-2 text-white/70 text-xs">
              <i className="ri-price-tag-3-line text-sage-400"></i>
              <span>最低価格保証</span>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex items-start justify-center p-2">
          <div className="w-1 h-3 bg-white/70 rounded-full animate-pulse"></div>
        </div>
      </div>

      {/* Custom Animation Styles */}
      <style>{`
        @keyframes slow-zoom {
          0%, 100% {
            transform: scale(1) translateX(0);
          }
          50% {
            transform: scale(1.08) translateX(-1%);
          }
        }
        @keyframes float-slow {
          0%, 100% {
            transform: translateY(0) translateX(0);
            opacity: 0.5;
          }
          50% {
            transform: translateY(-20px) translateX(10px);
            opacity: 0.8;
          }
        }
        @keyframes float-reverse {
          0%, 100% {
            transform: translateY(0) translateX(0);
            opacity: 0.6;
          }
          50% {
            transform: translateY(15px) translateX(-15px);
            opacity: 0.9;
          }
        }
        @keyframes pulse-slow {
          0%, 100% {
            transform: scale(1);
            opacity: 0.4;
          }
          50% {
            transform: scale(1.2);
            opacity: 0.7;
          }
        }
        @keyframes float-particle {
          0%, 100% {
            transform: translateY(0) translateX(0);
            opacity: 0;
          }
          10% {
            opacity: 1;
          }
          90% {
            opacity: 1;
          }
          100% {
            transform: translateY(-100px) translateX(20px);
            opacity: 0;
          }
        }
        @keyframes float-particle-delay {
          0%, 100% {
            transform: translateY(0) translateX(0);
            opacity: 0;
          }
          10% {
            opacity: 0.8;
          }
          90% {
            opacity: 0.8;
          }
          100% {
            transform: translateY(-80px) translateX(-15px);
            opacity: 0;
          }
        }
        @keyframes float-particle-slow {
          0%, 100% {
            transform: translateY(0) translateX(0);
            opacity: 0;
          }
          10% {
            opacity: 0.6;
          }
          90% {
            opacity: 0.6;
          }
          100% {
            transform: translateY(-120px) translateX(10px);
            opacity: 0;
          }
        }
        @keyframes light-ray {
          0%, 100% {
            opacity: 0;
            transform: rotate(20deg) translateY(0);
          }
          50% {
            opacity: 1;
            transform: rotate(20deg) translateY(-5%);
          }
        }
        @keyframes light-ray-delay {
          0%, 100% {
            opacity: 0;
            transform: rotate(-15deg) translateY(0);
          }
          50% {
            opacity: 0.8;
            transform: rotate(-15deg) translateY(-3%);
          }
        }
        .animate-slow-zoom { animation: slow-zoom 20s ease-in-out infinite; }
        .animate-float-slow { animation: float-slow 8s ease-in-out infinite; }
        .animate-float-reverse { animation: float-reverse 10s ease-in-out infinite; }
        .animate-pulse-slow { animation: pulse-slow 6s ease-in-out infinite; }
        .animate-float-particle { animation: float-particle 8s ease-in-out infinite; }
        .animate-float-particle-delay { animation: float-particle-delay 10s ease-in-out infinite 2s; }
        .animate-float-particle-slow { animation: float-particle-slow 12s ease-in-out infinite 1s; }
        .animate-light-ray { animation: light-ray 8s ease-in-out infinite; }
        .animate-light-ray-delay { animation: light-ray-delay 10s ease-in-out infinite 3s; }
      `}</style>
    </section>
  );
};

export default HeroSection;
