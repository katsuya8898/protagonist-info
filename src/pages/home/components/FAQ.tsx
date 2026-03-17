import { useState, useEffect } from 'react';

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    {
      question: '英語が全く話せなくても留学できますか？',
      answer: 'はい、問題ありません。初心者の方でも安心して学べるプログラムをご用意しています。特にセブ島留学ではマンツーマンレッスンが中心なので、自分のペースで学習できます。',
    },
    {
      question: '留学費用にはどのようなものが含まれますか？',
      answer: '基本的には授業料、宿泊費、食事（プランによる）が含まれます。航空券、ビザ費用、海外保険、現地での交通費や娯楽費は別途必要です。詳細はプランによって異なりますので、お気軽にご相談ください。',
    },
    {
      question: '短期間でも効果はありますか？',
      answer: '1週間からの短期留学でも、集中的に英語環境に身を置くことで効果を実感できます。ただし、より確実な英語力向上を目指す場合は、1ヶ月以上の滞在をおすすめしています。',
    },
    {
      question: 'ビザの手続きは難しいですか？',
      answer: 'バリ島・セブ島ともに、短期滞在であれば比較的簡単です。必要な手続きや書類については、お申し込み後に詳しくご案内し、サポートいたしますのでご安心ください。',
    },
    {
      question: '現地での生活サポートはありますか？',
      answer: 'はい、現地パートナーと連携し、24時間緊急サポート体制を整えています。また、出発前のオリエンテーションで現地の生活情報を詳しくお伝えします。',
    },
    {
      question: '一人での参加が不安です',
      answer: '多くの方が一人で参加されています。現地では同じように留学に来ている仲間と出会えますし、スタッフも親身にサポートしますので、すぐに馴染めるはずです。',
    },
    {
      question: 'キャンセル料はかかりますか？',
      answer: 'キャンセル料は出発日からの日数によって異なります。詳細はお申し込み時にご説明いたします。万が一の場合に備えて、キャンセル保険のご加入もおすすめしています。',
    },
    {
      question: '年齢制限はありますか？',
      answer: '基本的に18歳以上の方を対象としていますが、プログラムによっては高校生や親子留学も可能です。また、年齢の上限はありませんので、シニアの方もお気軽にご相談ください。',
    },
  ];

  useEffect(() => {
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.text = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.answer,
        },
      })),
    });
    document.head.appendChild(script);

    return () => {
      document.head.removeChild(script);
    };
  }, []);

  return (
    <section className="py-28 bg-gradient-to-b from-sand-100 via-sand-50 to-beige-50 relative overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 right-20 w-64 h-64 bg-primary/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-20 w-80 h-80 bg-accent/5 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row gap-16">
          {/* Left Side - Header */}
          <div className="lg:w-1/3">
            <div className="lg:sticky lg:top-32">
              <span className="inline-block text-primary text-sm font-semibold tracking-widest uppercase mb-4">
                FAQ
              </span>
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                よくある<br />ご質問
              </h2>
              <p className="text-lg text-gray-600 mb-8">
                留学に関する疑問や不安にお答えします。その他のご質問はお気軽にLINEでお問い合わせください。
              </p>
              <a
                href="https://lin.ee/oEhBlzd"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 bg-gradient-to-r from-primary to-primary/90 text-white px-8 py-4 rounded-full font-semibold hover:shadow-lg hover:shadow-primary/30 transition-all hover:scale-105 whitespace-nowrap cursor-pointer"
              >
                <i className="ri-line-fill text-xl"></i>
                <span>その他の質問はこちら</span>
              </a>
            </div>
          </div>

          {/* Right Side - FAQ Items */}
          <div className="lg:w-2/3">
            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <div
                  key={index}
                  className={`bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-lg transition-all duration-300 ${openIndex === index ? 'ring-2 ring-primary/30' : ''}`}
                >
                  <button
                    onClick={() => setOpenIndex(openIndex === index ? null : index)}
                    className="w-full px-8 py-6 flex items-center justify-between text-left cursor-pointer group"
                  >
                    <div className="flex items-center gap-4">
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 transition-colors ${openIndex === index ? 'bg-primary text-white' : 'bg-primary/10 text-primary'}`}>
                        <span className="font-bold text-sm">Q{index + 1}</span>
                      </div>
                      <span className="text-lg font-bold text-gray-900 pr-4 group-hover:text-primary transition-colors">
                        {faq.question}
                      </span>
                    </div>
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 transition-all ${openIndex === index ? 'bg-primary text-white rotate-180' : 'bg-gray-100 text-gray-500'}`}>
                      <i className="ri-arrow-down-s-line text-xl"></i>
                    </div>
                  </button>
                  <div className={`overflow-hidden transition-all duration-300 ${openIndex === index ? 'max-h-96' : 'max-h-0'}`}>
                    <div className="px-8 pb-6 pl-[88px]">
                      <div className="bg-gray-50 rounded-xl p-5">
                        <p className="text-gray-700 leading-relaxed">{faq.answer}</p>
                      </div>
                    </div>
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

export default FAQ;
