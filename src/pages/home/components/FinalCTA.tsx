
const FinalCTA = () => {
  return (
    <section className="py-28 relative overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="https://readdy.ai/api/search-image?query=Stunning%20tropical%20paradise%20aerial%20view%20with%20turquoise%20ocean%20meeting%20white%20sand%20beach%2C%20lush%20green%20palm%20trees%20and%20jungle%2C%20dramatic%20golden%20sunset%20sky%20with%20warm%20orange%20pink%20colors%2C%20cinematic%20drone%20photography%2C%20Bali%20and%20Cebu%20inspired%20landscape%2C%20ultra%20high%20quality%20travel%20destination%20photography&width=1920&height=800&seq=final-cta-bg-002&orientation=landscape"
          alt="留学先の美しい風景"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-sage-600/90 via-sage-500/80 to-sage-600/80"></div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-10 left-10 w-40 h-40 border border-white/10 rounded-full"></div>
        <div className="absolute bottom-10 right-10 w-60 h-60 border border-white/10 rounded-full"></div>
        <div className="absolute top-1/2 left-1/4 w-32 h-32 border border-white/10 rounded-full"></div>
        <div className="absolute top-20 right-1/4 w-24 h-24 bg-white/5 rounded-full blur-xl"></div>
        <div className="absolute bottom-20 left-1/3 w-40 h-40 bg-white/5 rounded-full blur-xl"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-5 py-2 mb-8">
            <i className="ri-chat-smile-3-line text-white"></i>
            <span className="text-sm text-white/90 font-medium">無料相談受付中</span>
          </div>
          
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-8 leading-tight">
            まずは無料相談から<br />始めませんか？
          </h2>
          <p className="text-xl text-white/90 mb-4 leading-relaxed">
            あなたの夢や目標をお聞かせください。<br className="hidden md:block" />
            LINEで気軽にご相談いただけます。
          </p>
          <p className="text-white/70 text-sm mb-12">
            原則24時間以内に返信いたします
          </p>
          
          {/* CTA Button */}
          <a
            href="https://lin.ee/oEhBlzd"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-4 bg-white text-sage-600 px-12 py-5 rounded-full text-lg font-bold hover:bg-gray-50 transition-all hover:scale-105 shadow-2xl whitespace-nowrap cursor-pointer"
          >
            <i className="ri-line-fill text-2xl text-[#06C755]"></i>
            <span>LINE で無料相談</span>
            <i className="ri-arrow-right-line text-xl opacity-0 -ml-2 group-hover:opacity-100 group-hover:ml-0 transition-all"></i>
          </a>
          
          {/* Trust Message */}
          <p className="text-white/60 text-sm mt-8 flex items-center justify-center gap-2">
            <i className="ri-shield-check-line"></i>
            しつこい営業は一切いたしません
          </p>
        </div>
      </div>
    </section>
  );
};

export default FinalCTA;
