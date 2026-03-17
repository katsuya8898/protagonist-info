import { useEffect, useState } from 'react';
import Header from '../../components/feature/Header';
import Footer from '../../components/feature/Footer';

const AboutPage = () => {
  const [activeTimeline, setActiveTimeline] = useState<number | null>(null);

  useEffect(() => {
    document.title = '会社概要 | PROTAGONIST. バリ島・セブ島留学';
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', 'PROTAGONIST.の理念と会社情報。人生の主人公はあなた自身。大阪発の留学斡旋サービスで、あなたの新しい一歩をサポートします。');
    }
  }, []);

  const timelineStories = [
    {
      title: 'バンコクでの転機',
      period: '2011年',
      image: 'https://images.unsplash.com/photo-1508009603885-50cf7c579365?w=800&h=600&fit=crop',
      content: [
        'たまたま旅行で訪れたバンコクで、価値観が大きく揺さぶられました。',
        '平日の昼間からお酒を飲みながらゆっくり過ごす欧米人の空気感。仕事と遊びの垣根がないタイ人の空気感。当時の日本では見られなかった「生き方の多様さ」を目の当たりにして、強く憧れました。',
        '「こんな世界があるのか」——その衝撃が、海外へ踏み出す決意の種になりました。',
      ],
    },
    {
      title: '留学のリアル',
      period: '挑戦と挫折',
      image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&h=600&fit=crop',
      content: [
        '留学先では、仕事が決まらず、残高が6万円まで減りました。次の家賃支払い日までに仕事が決まらないと帰国しないといけない状況に。',
        'そこから2日で100件以上レジュメを配り、やっと決まったバイト先では、英語力不足でいじめのような体験もしました。',
        'それでも、なんとか乗り越えることができたとき、留学で得られるのは言語だけじゃないと気づきました。',
        '問題解決能力、そして何より「環境が変わると自分も変わる」という実体験。それが、腹の底から理解できた瞬間でした。',
      ],
    },
    {
      title: 'キャリアと気づき',
      period: '成功の先にあったもの',
      image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&h=600&fit=crop',
      content: [
        '帰国後、「海外と日本を結ぶ仕事」がしたくてスタートアップの貿易会社へ。',
        'その後、外資系貿易会社の副社長に昇進。会社、肩書、時間、仲間もある程度の余裕はできました。',
        'でも、どこか満たされない感覚がありました。',
        '会社、肩書、家族、お金――"外的要因"で人生が制限され、主導権が自分にないことに本当の意味で気づいたのです。',
        '主導権を取り戻すため、新事業を決意しました。タイミングは来ない。やると決めた人から動き出す。',
      ],
    },
    {
      title: 'なぜ留学なのか',
      period: '言語を超えた価値',
      image: 'https://images.unsplash.com/photo-1488190211105-8b0e65b80b4e?w=800&h=600&fit=crop',
      content: [
        '留学で英語だけを学ぶ時代は、もう古いと思っています。',
        'AIなどの技術進化により、言語の壁は簡単になくなる時代がすぐそこまで来ています。',
        'では、これからの留学の価値とは何か？',
        '留学では、言語というスキルを学びながら、同時に「言葉が通じない環境」で問題を解決しながら生活していく経験ができます。',
        'この問題解決能力こそが、社会に出てから何よりも役に立つスキルです。',
        '言語習得と実践的な問題解決力——この2つを同時に得られるのは、留学だけだと考えています。',
        'だから、留学という選択肢を届けたい。本当の意味で自分の人生を歩みたい人に、この経験を提供したいのです。',
      ],
    },
  ];

  const stories = [
    {
      number: '01',
      title: 'バンコクでの衝撃',
      description: '大学3年生の時、初めての海外旅行でバンコクへ。そこで見た世界は、私の価値観を根底から覆しました。日本の「当たり前」が、世界では全く通用しない。この経験が、私の人生を変える第一歩となりました。',
      image: 'https://readdy.ai/api/search-image?query=Young%20Japanese%20traveler%20experiencing%20Bangkok%20Thailand%20for%20first%20time%2C%20vibrant%20street%20scene%20with%20colorful%20temples%20and%20markets%2C%20warm%20golden%20hour%20lighting%2C%20cultural%20discovery%20moment%2C%20authentic%20travel%20photography%2C%20natural%20candid%20style%2C%20inspiring%20wanderlust%20atmosphere&width=800&height=600&seq=about-story-01&orientation=landscape',
      gradient: 'from-amber-500/20 to-orange-500/20'
    },
    {
      number: '02',
      title: '留学という選択',
      description: '「もっと世界を知りたい」その想いから、セブ島への留学を決意。言葉も文化も違う環境で、毎日が挑戦の連続。でも、その中で得た経験と出会いが、今の私を形作っています。',
      image: 'https://readdy.ai/api/search-image?query=Japanese%20student%20studying%20abroad%20in%20Cebu%20Philippines%2C%20modern%20classroom%20with%20ocean%20view%2C%20diverse%20international%20students%20learning%20together%2C%20bright%20natural%20lighting%2C%20inspiring%20educational%20environment%2C%20authentic%20study%20abroad%20experience%2C%20warm%20tropical%20atmosphere&width=800&height=600&seq=about-story-02&orientation=landscape',
      gradient: 'from-sky-500/20 to-cyan-500/20'
    },
    {
      number: '03',
      title: '成功の裏にあった違和感',
      description: '帰国後、大手企業に就職し、副社長という役職まで登りつめました。周りから見れば「成功」かもしれない。でも、心の中には常に違和感がありました。「これは本当に、私が望んだ人生なのか？」',
      image: 'https://readdy.ai/api/search-image?query=Young%20Japanese%20businessman%20in%20modern%20office%20looking%20thoughtful%20at%20window%2C%20Tokyo%20cityscape%20view%2C%20contemplative%20mood%2C%20professional%20attire%2C%20natural%20window%20lighting%2C%20introspective%20moment%2C%20success%20and%20doubt%20theme%2C%20cinematic%20photography%20style&width=800&height=600&seq=about-story-03&orientation=landscape',
      gradient: 'from-violet-500/20 to-purple-500/20'
    },
    {
      number: '04',
      title: 'なぜ留学なのか',
      description: 'AIの進化により、言語の壁は急速に低くなっています。でも、留学の本当の価値は英語だけではありません。言葉が通じない環境で問題を解決し、異文化の中で生き抜く力。これこそが、これからの時代に最も必要なスキルです。留学は、語学とサバイバル力を同時に磨ける、唯一無二の経験なのです。',
      image: 'https://public.readdy.ai/ai/img_res/edited_67cf04f6f2a99df1d881967f9b6f0265_bb5d34c8.jpg',
      gradient: 'from-emerald-500/20 to-teal-500/20'
    }
  ];

  return (
    <div className="min-h-screen bg-sand-50">
      <Header />
      <main>
        {/* Hero Section */}
        <section className="relative pt-32 pb-24 overflow-hidden">
          <div className="absolute inset-0">
            <img
              src="https://readdy.ai/api/search-image?query=Inspiring%20journey%20and%20life%20transformation%20concept%2C%20person%20standing%20at%20crossroads%20looking%20towards%20bright%20horizon%2C%20path%20leading%20to%20new%20opportunities%2C%20dramatic%20sky%20with%20warm%20golden%20light%2C%20metaphor%20for%20taking%20control%20of%20life%2C%20cinematic%20landscape%20photography%2C%20empowering%20atmosphere&width=1920&height=800&seq=hero-journey-001&orientation=landscape"
              alt="人生の主人公になる"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/60"></div>
          </div>
          
          <div className="relative z-10 container mx-auto px-6 text-center">
            <div className="max-w-4xl mx-auto">
              <span className="inline-block text-white/90 text-sm font-semibold tracking-[0.3em] uppercase mb-6">
                Our Story
              </span>
              <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 leading-tight">
                なぜ、留学を<br className="md:hidden" />届けたいのか
              </h1>
              <p className="text-xl md:text-2xl text-white/90 font-light leading-relaxed">
                フリーターから副社長へ。<br />
                そして、主導権を取り戻す決意まで。
              </p>
            </div>
          </div>
        </section>

        {/* なぜこの事業をやるのか（ストーリー） */}
        <section className="py-24 bg-white">
          <div className="container mx-auto px-6">
            <div className="max-w-5xl mx-auto">
              <div className="text-center mb-16">
                <span className="inline-flex items-center gap-2 bg-accent/10 border border-accent/30 rounded-full px-5 py-2 mb-6">
                  <span className="w-1.5 h-1.5 bg-accent rounded-full animate-pulse"></span>
                  <span className="text-xs tracking-widest text-accent font-medium uppercase">
                    Background Story
                  </span>
                </span>
                <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
                  なぜ留学事業をするのか？
                </h2>
                <p className="text-lg text-gray-600">
                  フリーターから副社長へ。そして、主導権を取り戻す決意まで。
                </p>
              </div>

              {/* タイムライン */}
              <div className="space-y-8">
                {timelineStories.map((story, index) => (
                  <div
                    key={index}
                    className="group bg-beige-50 rounded-3xl shadow-lg border border-gray-100 overflow-hidden hover:shadow-2xl transition-all duration-500"
                  >
                    <div className="grid md:grid-cols-5 gap-0">
                      {/* 画像 */}
                      <div className="md:col-span-2 relative overflow-hidden">
                        <div className="aspect-[4/3] md:aspect-auto md:h-full">
                          <img
                            src={story.image}
                            alt={story.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"></div>
                        </div>
                        {/* 番号バッジ */}
                        <div className="absolute top-6 left-6 w-12 h-12 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg">
                          <span className="text-xl font-bold text-primary">{index + 1}</span>
                        </div>
                      </div>

                      {/* コンテンツ */}
                      <div className="md:col-span-3 p-8 md:p-12">
                        <div className="mb-4">
                          <span className="inline-block text-xs font-semibold text-accent bg-accent/10 px-3 py-1 rounded-full mb-3">
                            {story.period}
                          </span>
                          <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
                            {story.title}
                          </h3>
                        </div>

                        <div className="space-y-4 text-base text-gray-700 leading-relaxed">
                          {story.content.map((paragraph, pIndex) => (
                            <p key={pIndex}>{paragraph}</p>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* PROTAGONIST.の名前の由来 */}
        <section className="py-24 bg-beige-100">
          <div className="container mx-auto px-6">
            <div className="max-w-4xl mx-auto">
              <div className="text-center mb-12">
                <span className="inline-flex items-center gap-2 bg-primary/5 border border-primary/20 rounded-full px-5 py-2 mb-6">
                  <span className="w-1.5 h-1.5 bg-primary rounded-full animate-pulse"></span>
                  <span className="text-xs tracking-widest text-primary font-medium uppercase">
                    Origin
                  </span>
                </span>
                <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-8 leading-tight">
                  PROTAGONIST.という名前の由来
                </h2>
              </div>

              <div className="relative">
                {/* 引用風デザイン */}
                <div className="absolute -top-8 -left-4 md:-left-8 text-8xl md:text-9xl text-primary/10 font-serif leading-none select-none">
                  &ldquo;
                </div>

                <div className="relative bg-white rounded-3xl shadow-xl p-10 md:p-14 border border-gray-100">
                  <div className="space-y-6 text-lg text-gray-700 leading-relaxed">
                    <p>
                      ある程度の余裕ができても、本当に心の底からしたいことを考えたとき――会社が、肩書が、家族が、お金が。
                    </p>
                    <p>
                      実は、いろんな<strong className="text-gray-900 font-bold">外的要因で制限されている</strong>ことに気がつきました。
                    </p>
                    <p>
                      自分の人生のはずなのに、<strong className="text-gray-900 font-bold">自分でコントロールできる部分があまりに少ない</strong>。そのことにようやく気がついたのです。
                    </p>
                    <p>
                      そこから<strong className="text-gray-900 font-bold">「人生の主導権を自分に戻す」</strong>という考えが固まりました。
                    </p>
                    <p>
                      昔からなんとなく憧れていたブラジルに行った時に、強盗被害に遭い、携帯も財布も盗まれました。
                    </p>
                    <p>
                      後日、クラウドに残っていた数枚の動画を見返していると、偶然<strong className="text-gray-900 font-bold">「PROTAGONISTA」</strong>（ポルトガル語で「主人公」）のアートが映り込んでいたのです。
                    </p>
                    <p className="text-xl font-semibold text-primary">
                      "たまたま映った偶然"が、自分の考えと重なって――名前が決まりました。
                    </p>
                  </div>

                  {/* 装飾画像 */}
                  <div className="mt-10 rounded-2xl overflow-hidden shadow-lg">
                    <img
                      src="https://static.readdy.ai/image/981a8c8a6036ca02d524b31dac52c569/19f83201e46f12d1fd588938802feca2.jpeg"
                      alt="ブラジルの街並み"
                      className="w-full h-64 object-cover"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 大切にしていること */}
        <section className="py-32 bg-sand-50 overflow-hidden relative">
          {/* 背景装飾 */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden">
            <div className="absolute -top-60 -right-60 w-[700px] h-[700px] rounded-full bg-primary/5 blur-[100px]"></div>
            <div className="absolute -bottom-60 -left-60 w-[700px] h-[700px] rounded-full bg-accent/5 blur-[100px]"></div>
          </div>

          <div className="container mx-auto px-6 relative z-10">
            <div className="max-w-6xl mx-auto">

              {/* ヘッダー */}
              <div className="grid md:grid-cols-12 gap-8 items-end mb-24">
                <div className="md:col-span-5">
                  <span className="inline-flex items-center gap-2 bg-primary/10 border border-primary/20 rounded-full px-5 py-2 mb-6">
                    <span className="w-1.5 h-1.5 bg-primary rounded-full animate-pulse"></span>
                    <span className="text-xs tracking-[0.4em] text-primary font-semibold uppercase">Our Values</span>
                  </span>
                  <h2 className="text-5xl md:text-6xl font-black text-gray-900 leading-tight">
                    大切にして<br />いること
                  </h2>
                </div>
                <div className="md:col-span-7 md:pb-2">
                  <p className="text-base text-gray-500 leading-relaxed border-l-2 border-primary/30 pl-6">
                    PROTAGONIST.がサービスを提供するうえで、<br />
                    絶対に曲げない信念があります。
                  </p>
                </div>
              </div>

              {/* バリューリスト — エディトリアル横並び */}
              <div className="space-y-0 divide-y divide-gray-200">
                {[
                  {
                    icon: 'ri-hand-heart-line',
                    title: '押し売りは、絶対にしない',
                    subtitle: '「決める」のはあなた自身',
                    desc: '留学は人生の大きな決断です。だからこそ、こちらから無理に背中を押すことはしません。「今すぐ決めなくていい」「迷っていい」——そう伝えることが、本当の意味での誠実さだと思っています。',
                    detail: '相談に来てくれた方が、プレッシャーを感じることなく自分のペースで考えられる環境を作ること。それが私たちの出発点です。',
                    accentColor: 'text-amber-600',
                    accentBg: 'bg-amber-50',
                    accentBorder: 'border-amber-200',
                    dot: 'bg-amber-400',
                  },
                  {
                    icon: 'ri-shield-check-line',
                    title: '不安を、一緒に解消する',
                    subtitle: '出発前から、あなたの味方',
                    desc: '「英語が全然できないけど大丈夫？」「一人で行くのが怖い」「費用はどのくらいかかる？」——留学前の不安は、誰でも持っています。私自身も、そうでした。',
                    detail: 'だからこそ、出発前に「安心して動ける状態」を一緒に作ることを大切にしています。疑問はどんな小さなことでも、納得できるまで答えます。',
                    accentColor: 'text-primary',
                    accentBg: 'bg-primary/5',
                    accentBorder: 'border-primary/20',
                    dot: 'bg-primary',
                  },
                  {
                    icon: 'ri-compass-3-line',
                    title: '選択肢を、広げる',
                    subtitle: '留学は、人生の可能性を開く鍵',
                    desc: '留学で得られるのは英語力だけではありません。「こんな生き方もあるんだ」という気づき、異文化の中で問題を解決する力、そして自分への自信。',
                    detail: '私自身がそれを体験したからこそ、同じ経験を届けたい。留学という選択肢が、あなたの人生の幅を広げる一歩になることを信じています。',
                    accentColor: 'text-accent',
                    accentBg: 'bg-accent/5',
                    accentBorder: 'border-accent/20',
                    dot: 'bg-accent',
                  },
                  {
                    icon: 'ri-user-star-line',
                    title: '一人ひとりに、向き合う',
                    subtitle: '「あなた専用」のサポートを',
                    desc: '同じ留学でも、目的・英語レベル・予算・期間は人それぞれ。テンプレートの提案ではなく、あなたの状況と希望をしっかり見たうえで、最適なプランを一緒に考えます。',
                    detail: '担当者が変わることなく、相談から出発後まで同じ人間がサポートします。「あの人に頼んでよかった」と思ってもらえることが、私たちの一番の喜びです。',
                    accentColor: 'text-primary',
                    accentBg: 'bg-primary/5',
                    accentBorder: 'border-primary/20',
                    dot: 'bg-primary',
                  },
                  {
                    icon: 'ri-seedling-line',
                    title: '正直に、伝える',
                    subtitle: 'いいことも、悪いことも',
                    desc: '留学にはメリットだけでなく、デメリットや注意点もあります。費用のこと、現地の環境のこと、向いていないケースのこと——都合の悪いことも、包み隠さずお伝えします。',
                    detail: '「行ってみたら思っていたのと違った」という後悔をさせたくない。正直に伝えることが、長期的な信頼につながると信じています。',
                    accentColor: 'text-amber-600',
                    accentBg: 'bg-amber-50',
                    accentBorder: 'border-amber-200',
                    dot: 'bg-amber-400',
                  },
                ].map((item, index) => (
                  <div
                    key={index}
                    className="group grid md:grid-cols-12 gap-6 md:gap-12 items-start py-10 md:py-14 hover:bg-white/60 transition-colors duration-300 rounded-2xl px-4 -mx-4"
                  >
                    {/* 左：アイコン＋タイトル */}
                    <div className="md:col-span-5 flex items-start gap-5">
                      <div className={`w-12 h-12 rounded-xl ${item.accentBg} border ${item.accentBorder} flex items-center justify-center flex-shrink-0 mt-0.5`}>
                        <i className={`${item.icon} text-xl ${item.accentColor}`}></i>
                      </div>
                      <div>
                        <span className={`text-xs font-semibold tracking-widest uppercase ${item.accentColor} opacity-80 block mb-1`}>
                          {item.subtitle}
                        </span>
                        <h3 className="text-xl md:text-2xl font-black text-gray-900 leading-snug group-hover:text-primary transition-colors duration-300">
                          {item.title}
                        </h3>
                      </div>
                    </div>

                    {/* 右：説明文＋詳細 */}
                    <div className="md:col-span-7 space-y-4">
                      <p className="text-sm md:text-base text-gray-600 leading-relaxed">
                        {item.desc}
                      </p>
                      <div className={`flex gap-3 p-4 rounded-xl ${item.accentBg} border ${item.accentBorder}`}>
                        <div className={`w-0.5 flex-shrink-0 rounded-full ${item.dot} mt-1`}></div>
                        <p className="text-xs text-gray-500 leading-relaxed italic">
                          {item.detail}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* 締めのメッセージ */}
              <div className="mt-24 relative rounded-3xl overflow-hidden shadow-2xl">
                <div className="absolute inset-0">
                  <img
                    src="https://readdy.ai/api/search-image?query=Lush%20tropical%20green%20forest%20path%20with%20warm%20golden%20sunlight%20filtering%20through%20leaves%2C%20serene%20and%20inspiring%20nature%20scene%2C%20Bali%20Indonesia%20jungle%20atmosphere%2C%20soft%20bokeh%20background%2C%20peaceful%20journey%20metaphor%2C%20high%20quality%20photography%2C%20warm%20green%20tones&width=1200&height=400&seq=values-cta-bg-002&orientation=landscape"
                    alt=""
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-primary/90 via-primary/80 to-primary/60"></div>
                </div>
                <div className="relative z-10 px-10 md:px-20 py-16 md:py-20 flex flex-col md:flex-row md:items-center md:justify-between gap-8">
                  <div>
                    <p className="text-3xl md:text-4xl font-black text-white leading-snug mb-3">
                      あなたの人生の主人公は、<br />あなた自身。
                    </p>
                    <p className="text-sm text-white/70 leading-relaxed max-w-md">
                      私たちは、その一歩を踏み出すための「伴走者」でありたいと思っています。<br />
                      押しつけず、正直に、あなたのペースで。
                    </p>
                  </div>
                  <a
                    href="https://lin.ee/oEhBlzd"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-shrink-0 inline-flex items-center gap-3 bg-white text-primary px-8 py-4 rounded-full text-base font-bold hover:bg-secondary hover:shadow-xl transition-all duration-300 whitespace-nowrap cursor-pointer shadow-lg"
                  >
                    <i className="ri-line-fill text-2xl"></i>
                    <span>無料で相談する</span>
                    <i className="ri-arrow-right-line"></i>
                  </a>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* 会社情報 */}
        <section className="py-24 bg-beige-100">
          <div className="container mx-auto px-6">
            <div className="max-w-4xl mx-auto">
              <div className="text-center mb-12">
                <span className="inline-flex items-center gap-2 bg-primary/5 border border-primary/20 rounded-full px-5 py-2 mb-6">
                  <span className="w-1.5 h-1.5 bg-primary rounded-full animate-pulse"></span>
                  <span className="text-xs tracking-widest text-primary font-medium uppercase">
                    Company Info
                  </span>
                </span>
                <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
                  会社情報
                </h2>
              </div>
              
              <div className="bg-white rounded-3xl shadow-xl p-10 md:p-14 border border-gray-100">
                <div className="grid md:grid-cols-2 gap-10">
                  {[
                    { label: 'ブランド名', value: 'PROTAGONIST.', icon: 'ri-building-line' },
                    { label: '代表者名', value: '吉里 克也', icon: 'ri-user-line' },
                    { label: '所在地', value: '〒550-0014\n大阪府大阪市西区北堀江1-3-13', icon: 'ri-map-pin-line' },
                    { label: '事業内容', value: '留学斡旋サービス\n（バリ島留学・セブ島留学）', icon: 'ri-briefcase-line' },
                  ].map((item, index) => (
                    <div key={index} className="flex items-start gap-4">
                      <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0 shadow-md">
                        <i className={`${item.icon} text-2xl text-primary`}></i>
                      </div>
                      <div>
                        <dt className="text-sm font-medium text-gray-500 mb-2">{item.label}</dt>
                        <dd className="text-lg font-semibold text-gray-900 whitespace-pre-line leading-relaxed">{item.value}</dd>
                      </div>
                    </div>
                  ))}
                </div>

                {/* 代表プロフィール（控えめ） */}
                <div className="flex items-center justify-center gap-4 mt-12 pt-10 border-t border-gray-200">
                  <div className="w-16 h-16 rounded-full overflow-hidden shadow-lg flex-shrink-0">
                    <img
                      src="https://public.readdy.ai/ai/img_res/edited_281306cf18a003a3bae7b1503d294ddf_284d99cc.jpg"
                      alt="代表 吉里 克也"
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                  <div className="text-left">
                    <h3 className="text-xl font-bold text-gray-900">吉里 克也</h3>
                    <p className="text-sm text-gray-600">代表 / Founder</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-24 bg-white">
          <div className="container mx-auto px-6 text-center">
            <div className="max-w-3xl mx-auto">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
                まずは気軽に相談してください
              </h2>
              <p className="text-xl text-gray-600 mb-4">
                まだ迷っていても大丈夫。
              </p>
              <p className="text-lg text-gray-600 mb-12">
                希望を送るだけでOK。
              </p>
              <a
                href="https://lin.ee/oEhBlzd"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 bg-primary text-white px-12 py-6 rounded-full text-xl font-semibold hover:shadow-2xl hover:shadow-primary/30 transition-all hover:scale-105 whitespace-nowrap cursor-pointer"
              >
                <i className="ri-line-fill text-3xl"></i>
                <span>無料で相談する（LINE）</span>
                <i className="ri-arrow-right-line text-xl"></i>
              </a>
              
              <div className="flex flex-wrap items-center justify-center gap-6 md:gap-10 mt-14">
                {[
                  { icon: 'ri-money-dollar-circle-line', label: '手数料無料' },
                  { icon: 'ri-user-heart-line', label: '専任担当制' },
                  { icon: 'ri-shield-check-line', label: '最低価格保証' },
                ].map((item, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                      <i className={`${item.icon} text-xl text-primary`}></i>
                    </div>
                    <span className="text-base font-medium text-gray-700">{item.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default AboutPage;