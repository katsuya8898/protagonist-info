import { useEffect } from 'react';
import Header from '../../../components/feature/Header';
import Footer from '../../../components/feature/Footer';

const TermsPage = () => {
  useEffect(() => {
    document.title = '特定商取引法に基づく表記 | PROTAGONIST.';
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main className="pt-32 pb-24">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-8">
              特定商取引法に基づく表記
            </h1>

            <div className="prose prose-lg max-w-none">
              <div className="bg-gray-50 rounded-2xl p-8 space-y-6">
                <div className="border-b border-gray-200 pb-6">
                  <h2 className="text-lg font-bold text-gray-900 mb-2">事業者名</h2>
                  <p className="text-gray-700">PROTAGONIST.</p>
                </div>

                <div className="border-b border-gray-200 pb-6">
                  <h2 className="text-lg font-bold text-gray-900 mb-2">代表者</h2>
                  <p className="text-gray-700">吉里 克也</p>
                </div>

                <div className="border-b border-gray-200 pb-6">
                  <h2 className="text-lg font-bold text-gray-900 mb-2">所在地</h2>
                  <p className="text-gray-700">
                    〒550-0001<br />
                    大阪府大阪市西区1-3-13-702号
                  </p>
                </div>

                <div className="border-b border-gray-200 pb-6">
                  <h2 className="text-lg font-bold text-gray-900 mb-2">連絡先</h2>
                  <p className="text-gray-700 mb-2">
                    お問い合わせは、以下のLINEまたはお問い合わせフォームよりご連絡ください。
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

                <div className="border-b border-gray-200 pb-6">
                  <h2 className="text-lg font-bold text-gray-900 mb-2">サービス内容</h2>
                  <p className="text-gray-700">
                    留学斡旋サービス（バリ島留学・セブ島留学）<br />
                    留学に関する各種サポート業務
                  </p>
                </div>

                <div className="border-b border-gray-200 pb-6">
                  <h2 className="text-lg font-bold text-gray-900 mb-2">料金</h2>
                  <p className="text-gray-700 mb-2">
                    留学プログラムにより異なります。詳細は個別にお見積もりいたします。
                  </p>
                  <ul className="list-disc pl-6 space-y-1 text-gray-700">
                    <li>バリ島留学：月額150,000円〜（プログラム内容により変動）</li>
                    <li>セブ島留学：月額120,000円〜（プログラム内容により変動）</li>
                    <li>別途、航空券・ビザ費用・海外保険等が必要です</li>
                  </ul>
                </div>

                <div className="border-b border-gray-200 pb-6">
                  <h2 className="text-lg font-bold text-gray-900 mb-2">料金以外の必要費用</h2>
                  <ul className="list-disc pl-6 space-y-1 text-gray-700">
                    <li>航空券代</li>
                    <li>ビザ取得費用</li>
                    <li>海外旅行保険料</li>
                    <li>現地での交通費・娯楽費等</li>
                  </ul>
                </div>

                <div className="border-b border-gray-200 pb-6">
                  <h2 className="text-lg font-bold text-gray-900 mb-2">支払方法</h2>
                  <p className="text-gray-700">
                    銀行振込<br />
                    ※詳細はお申し込み時にご案内いたします
                  </p>
                </div>

                <div className="border-b border-gray-200 pb-6">
                  <h2 className="text-lg font-bold text-gray-900 mb-2">支払時期</h2>
                  <p className="text-gray-700">
                    お申し込み確定後、指定期日までにお支払いいただきます。<br />
                    詳細はお申し込み時にご案内いたします。
                  </p>
                </div>

                <div className="border-b border-gray-200 pb-6">
                  <h2 className="text-lg font-bold text-gray-900 mb-2">サービス提供時期</h2>
                  <p className="text-gray-700">
                    お申し込み後、お客様と協議の上決定した渡航日より、留学プログラムを提供いたします。
                  </p>
                </div>

                <div className="border-b border-gray-200 pb-6">
                  <h2 className="text-lg font-bold text-gray-900 mb-2">キャンセルポリシー</h2>
                  <p className="text-gray-700 mb-2">
                    お客様のご都合によりキャンセルされる場合、以下のキャンセル料が発生いたします。
                  </p>
                  <ul className="list-disc pl-6 space-y-1 text-gray-700">
                    <li>出発日の30日前まで：プログラム料金の20%</li>
                    <li>出発日の29日前〜15日前：プログラム料金の50%</li>
                    <li>出発日の14日前〜当日：プログラム料金の100%</li>
                  </ul>
                  <p className="text-gray-700 mt-2 text-sm">
                    ※航空券・ビザ等、既に手配済みの費用については、別途実費をご負担いただきます。<br />
                    ※天災・感染症等、やむを得ない事情によるキャンセルについては、個別に対応いたします。
                  </p>
                </div>

                <div className="border-b border-gray-200 pb-6">
                  <h2 className="text-lg font-bold text-gray-900 mb-2">返金について</h2>
                  <p className="text-gray-700">
                    キャンセルポリシーに基づき、返金対象となる金額がある場合は、お客様の指定口座へ振り込みにて返金いたします。振込手数料はお客様負担とさせていただきます。
                  </p>
                </div>

                <div>
                  <h2 className="text-lg font-bold text-gray-900 mb-2">免責事項</h2>
                  <p className="text-gray-700 mb-2">
                    以下の場合、当社は責任を負いかねます。
                  </p>
                  <ul className="list-disc pl-6 space-y-1 text-gray-700">
                    <li>天災地変、戦争、暴動、テロ、感染症の流行等、不可抗力による留学プログラムの中止・変更</li>
                    <li>お客様の故意または過失による損害</li>
                    <li>現地パートナー企業の責に帰すべき事由による損害（ただし、当社は誠意をもって対応いたします）</li>
                  </ul>
                </div>
              </div>

              <div className="mt-12 bg-primary/5 border-l-4 border-primary p-6 rounded-lg">
                <h3 className="font-bold text-gray-900 mb-2 flex items-center">
                  <div className="w-5 h-5 flex items-center justify-center mr-2">
                    <i className="ri-information-line text-primary text-xl"></i>
                  </div>
                  ご不明な点がございましたら
                </h3>
                <p className="text-gray-700 text-sm leading-relaxed mb-4">
                  特定商取引法に基づく表記について、ご不明な点やご質問がございましたら、お気軽にお問い合わせください。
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

export default TermsPage;