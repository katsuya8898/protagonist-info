

const ProcessFlow = () => {
  const steps = [
    {
      number: '01',
      title: '無料相談',
      description: 'LINEで気軽にご相談。目的や予算をお聞かせください',
      icon: 'ri-chat-smile-3-line',
      image: 'https://readdy.ai/api/search-image?query=Friendly%20online%20consultation%20chat%20on%20smartphone%20screen%20showing%20warm%20conversation%2C%20modern%20communication%20concept%20with%20message%20bubbles%2C%20soft%20natural%20lighting%2C%20minimal%20clean%20design%2C%20professional%20customer%20service%20illustration%2C%20cozy%20home%20setting&width=500&height=400&seq=process-step1-rich-002&orientation=landscape',
      color: 'from-sage-500 to-sage-400',
    },
    {
      number: '02',
      title: 'プラン提案',
      description: 'あなたに最適な留学プランをオーダーメイドで作成',
      icon: 'ri-file-list-3-line',
      image: 'https://readdy.ai/api/search-image?query=Custom%20travel%20plan%20document%20with%20tropical%20destination%20photos%20spread%20on%20modern%20desk%2C%20personalized%20itinerary%20design%20with%20colorful%20sticky%20notes%2C%20professional%20proposal%20presentation%2C%20organized%20planning%20materials%2C%20bright%20modern%20office%20setting%20with%20plants&width=500&height=400&seq=process-step2-rich-002&orientation=landscape',
      color: 'from-terracotta-400 to-terracotta-500',
    },
    {
      number: '03',
      title: 'お申し込み',
      description: '内容にご納得いただけたら正式にお申し込み',
      icon: 'ri-edit-line',
      image: 'https://readdy.ai/api/search-image?query=Signing%20important%20document%20with%20elegant%20pen%20on%20clean%20white%20desk%2C%20contract%20agreement%20moment%20with%20happy%20expression%2C%20professional%20business%20transaction%2C%20successful%20deal%20atmosphere%2C%20bright%20positive%20lighting%2C%20celebration%20moment&width=500&height=400&seq=process-step3-rich-002&orientation=landscape',
      color: 'from-slate-500 to-slate-400',
    },
    {
      number: '04',
      title: '渡航準備',
      description: 'ビザ・航空券・保険など、必要な手続きをサポート',
      icon: 'ri-passport-line',
      image: 'https://readdy.ai/api/search-image?query=Travel%20preparation%20essentials%20flat%20lay%20with%20passport%2C%20boarding%20pass%2C%20travel%20insurance%20documents%2C%20packing%20checklist%20on%20clipboard%2C%20organized%20travel%20items%20on%20white%20marble%20surface%2C%20ready%20for%20adventure%20atmosphere%2C%20top%20view%20photography&width=500&height=400&seq=process-step4-rich-002&orientation=landscape',
      color: 'from-beige-400 to-beige-500',
    },
    {
      number: '05',
      title: '出発',
      description: 'いよいよ留学スタート！現地でも安心サポート',
      icon: 'ri-plane-line',
      image: 'https://readdy.ai/api/search-image?query=Airplane%20taking%20off%20into%20beautiful%20golden%20sunset%20sky%20with%20dramatic%20clouds%2C%20exciting%20journey%20beginning%20to%20tropical%20destination%2C%20inspiring%20travel%20moment%2C%20warm%20orange%20and%20pink%20colors%2C%20adventure%20starts%20now%20atmosphere%2C%20professional%20aviation%20photography&width=500&height=400&seq=process-step5-rich-002&orientation=landscape',
      color: 'from-sand-400 to-sand-500',
    }
  ];

  return (
    <section className="py-28 bg-gradient-to-b from-beige-50 via-sand-100/50 to-beige-50 relative overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-40 -left-20 w-80 h-80 bg-sage-500/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-40 -right-20 w-80 h-80 bg-terracotta-400/5 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-20">
          <span className="inline-block text-sage-500 text-sm font-semibold tracking-widest uppercase mb-4">
            Process
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            留学までの流れ
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            初めての方でも安心。5つのステップで理想の留学を実現します
          </p>
        </div>

        {/* Desktop Timeline */}
        <div className="hidden lg:block max-w-6xl mx-auto">
          <div className="relative">
            {/* Connection Line */}
            <div className="absolute top-32 left-0 right-0 h-1 bg-gradient-to-r from-sage-500 via-terracotta-400 to-sand-400 rounded-full"></div>
            
            <div className="grid grid-cols-5 gap-6">
              {steps.map((step, index) => (
                <div key={index} className="relative group">
                  {/* Card */}
                  <div className="bg-white rounded-2xl shadow-lg overflow-hidden transition-all duration-500 group-hover:shadow-2xl group-hover:-translate-y-3">
                    {/* Image */}
                    <div className="relative h-36 overflow-hidden">
                      <img
                        src={step.image}
                        alt={step.title}
                        className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-110"
                      />
                      <div className={`absolute inset-0 bg-gradient-to-t ${step.color} opacity-30`}></div>
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                      <div className="absolute bottom-3 left-4 text-4xl font-bold text-white drop-shadow-lg">
                        {step.number}
                      </div>
                    </div>
                    
                    {/* Content */}
                    <div className="p-5">
                      <div className={`w-12 h-12 bg-gradient-to-br ${step.color} rounded-xl flex items-center justify-center mb-4 shadow-lg`}>
                        <i className={`${step.icon} text-xl text-white`}></i>
                      </div>
                      <h3 className="text-lg font-bold text-gray-900 mb-2">
                        {step.title}
                      </h3>
                      <p className="text-sm text-gray-600 leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </div>
                  
                  {/* Timeline Dot */}
                  <div className={`absolute -top-2 left-1/2 transform -translate-x-1/2 w-8 h-8 bg-gradient-to-br ${step.color} rounded-full border-4 border-white shadow-lg z-10 group-hover:scale-125 transition-transform`}></div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Mobile/Tablet Layout */}
        <div className="lg:hidden max-w-lg mx-auto">
          <div className="relative">
            {/* Vertical Line */}
            <div className="absolute left-7 top-0 bottom-0 w-1 bg-gradient-to-b from-sage-500 via-terracotta-400 to-sand-400 rounded-full"></div>
            
            <div className="space-y-8">
              {steps.map((step, index) => (
                <div key={index} className="relative flex items-start gap-6">
                  {/* Timeline Dot */}
                  <div className={`relative z-10 w-14 h-14 bg-gradient-to-br ${step.color} rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg`}>
                    <span className="text-white font-bold text-lg">{step.number}</span>
                  </div>
                  
                  {/* Card */}
                  <div className="flex-1 bg-white rounded-2xl shadow-lg overflow-hidden">
                    <div className="relative h-32">
                      <img
                        src={step.image}
                        alt={step.title}
                        className="w-full h-full object-cover object-top"
                      />
                      <div className={`absolute inset-0 bg-gradient-to-t ${step.color} opacity-20`}></div>
                      <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
                    </div>
                    <div className="p-5">
                      <div className="flex items-center gap-3 mb-2">
                        <div className={`w-10 h-10 bg-gradient-to-br ${step.color} rounded-lg flex items-center justify-center shadow`}>
                          <i className={`${step.icon} text-lg text-white`}></i>
                        </div>
                        <h3 className="text-lg font-bold text-gray-900">
                          {step.title}
                        </h3>
                      </div>
                      <p className="text-sm text-gray-600">
                        {step.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-20">
          <a
            href="https://lin.ee/oEhBlzd"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 bg-gradient-to-r from-sage-500 to-sage-600 text-white px-10 py-4 rounded-full text-base font-semibold hover:shadow-xl hover:shadow-sage-500/30 transition-all hover:scale-105 whitespace-nowrap cursor-pointer"
          >
            <i className="ri-line-fill text-xl"></i>
            <span>まずは無料相談から</span>
            <i className="ri-arrow-right-line"></i>
          </a>
        </div>
      </div>
    </section>
  );
};

export default ProcessFlow;
