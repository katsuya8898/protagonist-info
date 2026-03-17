import { useEffect } from 'react';
import Header from '../../../components/feature/Header';
import Footer from '../../../components/feature/Footer';

const PrivacyPage = () => {
  useEffect(() => {
    document.title = 'プライバシーポリシー | PROTAGONIST.';
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main className="pt-32 pb-24">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-8">
              プライバシーポリシー
            </h1>

            <div className="prose prose-lg max-w-none">
              <p className="text-gray-600 mb-8">
                PROTAGONIST.（以下「当社」）は、お客様の個人情報保護の重要性について認識し、個人情報の保護に関する法律（以下「個人情報保護法」）を遵守すると共に、以下のプライバシーポリシー（以下「本ポリシー」）に従い、適切な取扱い及び保護に努めます。
              </p>

              <h2 className="text-2xl font-bold text-gray-900 mt-12 mb-4">1. 個人情報の定義</h2>
              <p className="text-gray-700 leading-relaxed mb-6">
                本ポリシーにおいて、個人情報とは、個人情報保護法第2条第1項により定義された個人情報、すなわち、生存する個人に関する情報であって、当該情報に含まれる氏名、生年月日その他の記述等により特定の個人を識別することができるもの（他の情報と容易に照合することができ、それにより特定の個人を識別することができることとなるものを含みます）を指します。
              </p>

              <h2 className="text-2xl font-bold text-gray-900 mt-12 mb-4">2. 個人情報の収集方法</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                当社は、以下の方法により個人情報を収集することがあります。
              </p>
              <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-6">
                <li>お問い合わせフォームからのご入力</li>
                <li>LINEでのお問い合わせ</li>
                <li>メールでのお問い合わせ</li>
                <li>留学プログラムへのお申し込み</li>
                <li>その他、当社サービスのご利用</li>
              </ul>

              <h2 className="text-2xl font-bold text-gray-900 mt-12 mb-4">3. 収集する個人情報の項目</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                当社が収集する個人情報は、以下の通りです。
              </p>
              <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-6">
                <li>氏名</li>
                <li>メールアドレス</li>
                <li>電話番号</li>
                <li>住所</li>
                <li>生年月日</li>
                <li>パスポート情報（留学申込時）</li>
                <li>その他、サービス提供に必要な情報</li>
              </ul>

              <h2 className="text-2xl font-bold text-gray-900 mt-12 mb-4">4. 個人情報の利用目的</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                当社は、収集した個人情報を以下の目的で利用いたします。
              </p>
              <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-6">
                <li>お問い合わせへの対応</li>
                <li>留学プログラムのご案内及び提供</li>
                <li>留学に関する各種手続きのサポート</li>
                <li>サービスの改善及び新サービスの開発</li>
                <li>メールマガジンや各種お知らせの配信</li>
                <li>統計データの作成（個人を特定できない形式）</li>
                <li>その他、上記利用目的に付随する目的</li>
              </ul>

              <h2 className="text-2xl font-bold text-gray-900 mt-12 mb-4">5. 個人情報の第三者提供</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                当社は、以下の場合を除き、お客様の同意なく個人情報を第三者に提供することはありません。
              </p>
              <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-6">
                <li>法令に基づく場合</li>
                <li>人の生命、身体又は財産の保護のために必要がある場合であって、本人の同意を得ることが困難である場合</li>
                <li>留学プログラムの提供に必要な範囲で、現地パートナー企業に提供する場合</li>
                <li>業務委託先に提供する場合（適切な管理を行います）</li>
              </ul>

              <h2 className="text-2xl font-bold text-gray-900 mt-12 mb-4">6. 個人情報の管理</h2>
              <p className="text-gray-700 leading-relaxed mb-6">
                当社は、個人情報の正確性を保ち、これを安全に管理いたします。個人情報への不正アクセス、紛失、破壊、改ざん及び漏洩などを防止するため、適切なセキュリティ対策を実施いたします。
              </p>

              <h2 className="text-2xl font-bold text-gray-900 mt-12 mb-4">7. 個人情報の開示・訂正・削除</h2>
              <p className="text-gray-700 leading-relaxed mb-6">
                お客様は、当社に対してご自身の個人情報の開示、訂正、削除等を求めることができます。ご希望の場合は、お問い合わせフォームまたはLINEよりご連絡ください。
              </p>

              <h2 className="text-2xl font-bold text-gray-900 mt-12 mb-4">8. Cookie（クッキー）について</h2>
              <p className="text-gray-700 leading-relaxed mb-6">
                当社のウェブサイトでは、サービスの利便性向上のためCookieを使用することがあります。Cookieの使用を希望されない場合は、ブラウザの設定により無効化することができます。
              </p>

              <h2 className="text-2xl font-bold text-gray-900 mt-12 mb-4">9. プライバシーポリシーの変更</h2>
              <p className="text-gray-700 leading-relaxed mb-6">
                当社は、法令の変更等に伴い、本ポリシーを変更することがあります。変更後のプライバシーポリシーは、本ウェブサイトに掲載した時点で効力を生じるものとします。
              </p>

              <h2 className="text-2xl font-bold text-gray-900 mt-12 mb-4">10. お問い合わせ窓口</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                個人情報の取扱いに関するお問い合わせは、以下よりご連絡ください。
              </p>
              <div className="bg-gray-50 p-6 rounded-xl mb-6">
                <p className="text-gray-700 mb-2">
                  <strong>PROTAGONIST.</strong>
                </p>
                <p className="text-gray-700 mb-2">
                  代表：吉里 克也
                </p>
                <p className="text-gray-700 mb-4">
                  所在地：大阪府大阪市西区1-3-13-702号
                </p>
                <a
                  href="https://lin.ee/oEhBlzd"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center text-primary font-medium hover:text-primary/80 cursor-pointer"
                >
                  <i className="ri-line-fill mr-2"></i>
                  LINEでお問い合わせ
                </a>
              </div>

              <p className="text-gray-600 text-sm mt-12">
                制定日：2025年1月1日
              </p>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default PrivacyPage;