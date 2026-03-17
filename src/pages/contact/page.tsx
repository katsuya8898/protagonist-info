import { useEffect } from 'react';
import Header from '../../components/feature/Header';
import Footer from '../../components/feature/Footer';

const ContactPage = () => {
  useEffect(() => {
    document.title = 'お問い合わせ | PROTAGONIST. バリ島・セブ島留学';
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', 'PROTAGONIST.へのお問い合わせ。LINEまたはフォームからお気軽にご相談ください。原則24時間以内に返信いたします。');
    }
  }, []);

  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        {/* Page Header */}
        <section className="pt-32 pb-16 bg-white">
          <div className="container mx-auto px-6 text-center">
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-4">
              お問い合わせ
            </h1>
            <p className="text-xl text-gray-600">
              お気軽にご相談ください
            </p>
          </div>
        </section>

        {/* LINE Contact Section */}
        <section className="py-16 bg-gradient-to-br from-primary via-primary to-primary/80">
          <div className="container mx-auto px-6">
            <div className="max-w-2xl mx-auto bg-white rounded-3xl shadow-2xl p-12 text-center">
              <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <i className="ri-line-fill text-5xl text-primary"></i>
              </div>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                LINEで無料相談
              </h2>
              <p className="text-lg text-gray-700 mb-8 leading-relaxed">
                最も早く、気軽にご相談いただけます。<br />
                留学に関するご質問やご相談に、<br />
                <strong className="text-primary">原則24時間以内</strong>に返信いたします。
              </p>
              <a
                href="https://lin.ee/oEhBlzd"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-3 bg-primary text-white px-12 py-5 rounded-full text-lg font-bold hover:bg-primary/90 transition-all hover:scale-105 shadow-lg whitespace-nowrap cursor-pointer mb-6"
              >
                <i className="ri-line-fill text-2xl"></i>
                <span>LINE を開く</span>
              </a>
              <div className="pt-6 border-t border-gray-200">
                <p className="text-sm text-gray-600 mb-4">
                  または、QRコードを読み取ってください
                </p>
                <div className="inline-block p-4 bg-gray-50 rounded-xl">
                  <img
                    src="https://qr-official.line.me/gs/M_904pqrwl_GW.png"
                    alt="LINE QRコード"
                    className="w-32 h-32"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Google Form Section */}
        <section className="py-24 bg-white">
          <div className="container mx-auto px-6">
            <div className="max-w-3xl mx-auto">
              <div className="text-center mb-10">
                <h2 className="text-3xl font-bold text-gray-900 mb-4">
                  フォームでのお問い合わせ
                </h2>
                <p className="text-gray-600 leading-relaxed">
                  LINEをお使いでない方は、<br className="md:hidden" />Googleフォームからもお問い合わせいただけます。
                </p>
              </div>

              <div className="text-center">
                <a
                  href="https://docs.google.com/forms/d/e/1FAIpQLSeFC8odUbBAX2-FaJaqkZUJVOxrK_MGbSmsMy68yzzI3XTX2A/viewform"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center space-x-3 bg-gray-900 text-white px-12 py-5 rounded-full text-lg font-bold hover:bg-gray-800 transition-all hover:scale-105 shadow-lg whitespace-nowrap cursor-pointer"
                >
                  <div className="w-6 h-6 flex items-center justify-center">
                    <i className="ri-file-list-3-line text-2xl"></i>
                  </div>
                  <span>お問い合わせフォームを開く</span>
                </a>
              </div>

              {/* Additional Info */}
              <div className="mt-12 bg-gray-50 rounded-2xl p-8">
                <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center">
                  <div className="w-5 h-5 flex items-center justify-center mr-2">
                    <i className="ri-information-line text-primary text-xl"></i>
                  </div>
                  お問い合わせについて
                </h3>
                <ul className="space-y-3 text-sm text-gray-700">
                  <li className="flex items-start">
                    <div className="w-4 h-4 flex items-center justify-center mr-2 mt-0.5">
                      <i className="ri-check-line text-primary text-base"></i>
                    </div>
                    <span>原則24時間以内に返信いたします（土日祝日を除く）</span>
                  </li>
                  <li className="flex items-start">
                    <div className="w-4 h-4 flex items-center justify-center mr-2 mt-0.5">
                      <i className="ri-check-line text-primary text-base"></i>
                    </div>
                    <span>お急ぎの方はLINEでのご相談をおすすめします</span>
                  </li>
                  <li className="flex items-start">
                    <div className="w-4 h-4 flex items-center justify-center mr-2 mt-0.5">
                      <i className="ri-check-line text-primary text-base"></i>
                    </div>
                    <span>ご相談は無料です。お気軽にお問い合わせください</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default ContactPage;
