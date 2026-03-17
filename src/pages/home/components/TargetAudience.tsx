
const TargetAudience = () => {
  const audiences = [
    {
      icon: 'ri-translate-2',
      text: '英語力を本気で伸ばしたい',
      description: 'マンツーマンレッスンで効率的に上達',
      color: 'from-primary to-emerald-500',
    },
    {
      icon: 'ri-computer-line',
      text: 'リモートワークしながら海外生活',
      description: 'Wi-Fi完備の快適な環境で仕事も両立',
      color: 'from-accent to-sky-500',
    },
    {
      icon: 'ri-global-line',
      text: '異文化体験で視野を広げたい',
      description: '多国籍な仲間との出会いが待っています',
      color: 'from-rose-400 to-orange-400',
    },
    {
      icon: 'ri-briefcase-line',
      text: 'キャリアチェンジの準備期間に',
      description: '新しいスキルを身につける絶好の機会',
      color: 'from-amber-500 to-orange-500',
    },
    {
      icon: 'ri-heart-line',
      text: '自分を見つめ直す時間が欲しい',
      description: '日常から離れて自分と向き合う時間を',
      color: 'from-rose-500 to-red-400',
    },
    {
      icon: 'ri-star-line',
      text: '新しい自分に出会いたい',
      description: '挑戦が自信と成長をもたらします',
      color: 'from-teal-400 to-emerald-500',
    },
  ];

  return (
    <section className="py-28 relative overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="https://readdy.ai/api/search-image?query=Beautiful%20tropical%20beach%20sunset%20with%20palm%20trees%20silhouette%20golden%20hour%20light%20peaceful%20ocean%20view%20warm%20orange%20and%20pink%20sky%20paradise%20destination%20travel%20inspiration%20dreamy%20atmosphere%20soft%20colors&width=1920&height=1080&seq=target-bg-001&orientation=landscape"
          alt="Background"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-sand-50 via-sand-50/95 to-sand-50/90"></div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-20 -right-20 w-96 h-96 bg-primary/5 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-20 -left-20 w-96 h-96 bg-accent/5 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] border border-primary/5 rounded-full"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] border border-primary/10 rounded-full"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-2 bg-primary/10 rounded-full px-5 py-2 mb-6">
            <i className="ri-user-heart-line text-primary"></i>
            <span className="text-primary text-sm font-semibold tracking-wide">For You</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            こんな方に<span className="text-primary">おすすめ</span>です
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
            PROTAGONIST.の留学プログラムは、様々な目的を持つ方にご利用いただけます
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {audiences.map((item, index) => (
            <div
              key={index}
              className="group relative bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-white/50"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Hover Gradient Background */}
              <div className={`absolute inset-0 bg-gradient-to-br ${item.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500 rounded-3xl`}></div>
              
              {/* Icon */}
              <div className="relative mb-6">
                <div className={`w-16 h-16 bg-gradient-to-br ${item.color} rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-500`}>
                  <i className={`${item.icon} text-2xl text-white`}></i>
                </div>
                <div className={`absolute -inset-2 bg-gradient-to-br ${item.color} opacity-20 rounded-2xl blur-xl group-hover:opacity-40 transition-opacity duration-500`}></div>
              </div>
              
              {/* Content */}
              <div className="relative">
                <h3 className="text-gray-900 font-bold text-xl mb-3 group-hover:text-gray-800 transition-colors">
                  {item.text}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed">
                  {item.description}
                </p>
              </div>

              {/* Arrow Icon */}
              <div className="absolute bottom-8 right-8 w-10 h-10 flex items-center justify-center rounded-full bg-gray-100 group-hover:bg-primary/10 transition-colors duration-300">
                <i className="ri-arrow-right-line text-gray-400 group-hover:text-primary transition-colors duration-300"></i>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-20">
          <div className="inline-flex flex-col sm:flex-row items-center gap-4 bg-gradient-to-r from-primary/5 via-white to-accent/5 border border-primary/10 rounded-2xl px-10 py-6 shadow-lg">
            <div className="w-14 h-14 bg-gradient-to-br from-primary to-emerald-500 rounded-xl flex items-center justify-center shadow-lg">
              <i className="ri-lightbulb-flash-line text-2xl text-white"></i>
            </div>
            <div className="text-center sm:text-left">
              <p className="text-gray-800 font-bold text-lg mb-1">
                どんな目的でも大丈夫
              </p>
              <p className="text-gray-500 text-sm">
                まずはお気軽にご相談ください。あなたに最適なプランをご提案します。
              </p>
            </div>
            <a
              href="/contact"
              className="whitespace-nowrap bg-primary hover:bg-primary/90 text-white font-semibold px-6 py-3 rounded-xl transition-all duration-300 hover:shadow-lg cursor-pointer"
            >
              無料相談する
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TargetAudience;
