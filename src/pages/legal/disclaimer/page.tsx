import { useEffect } from 'react';
import Header from '../../../components/feature/Header';
import Footer from '../../../components/feature/Footer';

const DisclaimerPage = () => {
  useEffect(() => {
    document.title = '免責事項 | PROTAGONIST.';
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main className="pt-32 pb-24">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-8">
              免責事項
            </h1>

            <div className="prose prose-lg max-w-none">
              <p className="text-gray-600 mb-8">
                PROTAGONIST.（以下「当社」）が提供する留学斡旋サービス及び本ウェブサイトのご利用にあたり、以下の免責事項をご確認ください。
              </p>

              <h2 className="text-2xl font-bold text-gray-900 mt-12 mb-4">1. ウェブサイトの情報について</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                当社は、本ウェブサイトに掲載する情報の正確性、完全性、有用性等について、細心の注意を払っておりますが、その内容について保証するものではありません。
              </p>
              <p className="text-gray-700 leading-relaxed mb-6">
                本ウェブサイトの情報は予告なく変更または削除される場合があります。また、情報の更新が遅れる場合もございますので、最新情報については直接お問い合わせください。
              </p>

              <h2 className="text-2xl font-bold text-gray-900 mt-12 mb-4">2. リンク先のウェブサイトについて</h2>
              <p className="text-gray-700 leading-relaxed mb-6">
                本ウェブサイトから他のウェブサイトへのリンクが含まれている場合がありますが、リンク先のウェブサイトの内容について、当社は一切の責任を負いません。リンク先のウェブサイトは、それぞれの運営者の責任において運営されています。
              </p>

              <h2 className="text-2xl font-bold text-gray-900 mt-12 mb-4">3. 留学プログラムについて</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                当社が提供する留学プログラムは、現地パートナー企業と連携して提供しております。以下の事項について、あらかじめご了承ください。
              </p>
              <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-6">
                <li>現地の政治情勢、治安状況、自然災害、感染症の流行等により、プログラムの内容が変更または中止となる場合があります</li>
                <li>現地パートナー企業の都合により、宿泊施設や授業内容等が変更となる場合があります</li>
                <li>お客様の健康状態、語学力、適応能力等により、期待される効果が得られない場合があります</li>
                <li>現地での生活において、文化や習慣の違いによるトラブルが発生する可能性があります</li>
              </ul>

              <h2 className="text-2xl font-bold text-gray-900 mt-12 mb-4">4. 不可抗力による免責</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                以下のような不可抗力による損害について、当社は責任を負いかねます。
              </p>
              <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-6">
                <li>天災地変（地震、津波、台風、洪水等）</li>
                <li>戦争、暴動、テロ行為</li>
                <li>感染症の流行（パンデミック等）</li>
                <li>政府による渡航制限や入国制限</li>
                <li>航空会社のストライキや運休</li>
                <li>その他、当社の責に帰すことのできない事由</li>
              </ul>

              <h2 className="text-2xl font-bold text-gray-900 mt-12 mb-4">5. お客様の責任について</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                以下の事項については、お客様ご自身の責任において対応いただきます。
              </p>
              <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-6">
                <li>パスポート、ビザ等の取得及び有効期限の管理</li>
                <li>海外旅行保険への加入</li>
                <li>健康管理及び必要な予防接種の実施</li>
                <li>現地の法律、規則、習慣の遵守</li>
                <li>貴重品の管理</li>
                <li>個人的な事故、疾病、盗難等への対応</li>
              </ul>

              <h2 className="text-2xl font-bold text-gray-900 mt-12 mb-4">6. 損害賠償の制限</h2>
              <p className="text-gray-700 leading-relaxed mb-6">
                当社のサービス提供に関連して、お客様に損害が発生した場合、当社の責に帰すべき事由による場合を除き、当社は一切の責任を負いません。また、当社の責に帰すべき事由による場合であっても、当社の賠償責任は、お客様が当社に支払った料金の範囲内に限定されるものとします。
              </p>

              <h2 className="text-2xl font-bold text-gray-900 mt-12 mb-4">7. 現地パートナー企業について</h2>
              <p className="text-gray-700 leading-relaxed mb-6">
                当社は、信頼できる現地パートナー企業と提携しておりますが、現地パートナー企業が提供するサービスの品質について、完全に保証するものではありません。現地パートナー企業に起因する問題については、当社は誠意をもって対応いたしますが、最終的な責任は現地パートナー企業が負うものとします。
              </p>

              <h2 className="text-2xl font-bold text-gray-900 mt-12 mb-4">8. 個人情報の取り扱い</h2>
              <p className="text-gray-700 leading-relaxed mb-6">
                お客様の個人情報の取り扱いについては、当社の「プライバシーポリシー」に従います。ただし、不正アクセス、コンピュータウイルス等による情報漏洩について、当社が合理的な安全対策を講じていた場合は、責任を負いかねます。
              </p>

              <h2 className="text-2xl font-bold text-gray-900 mt-12 mb-4">9. 免責事項の変更</h2>
              <p className="text-gray-700 leading-relaxed mb-6">
                当社は、必要に応じて本免責事項を変更することがあります。変更後の免責事項は、本ウェブサイトに掲載した時点で効力を生じるものとします。
              </p>

              <div className="mt-12 bg-primary/5 border-l-4 border-primary p-6 rounded-lg">
                <h3 className="font-bold text-gray-900 mb-2 flex items-center">
                  <div className="w-5 h-5 flex items-center justify-center mr-2">
                    <i className="ri-information-line text-primary text-xl"></i>
                  </div>
                  安心してご利用いただくために
                </h3>
                <p className="text-gray-700 text-sm leading-relaxed mb-4">
                  当社は、お客様に安心して留学していただけるよう、最大限のサポートを提供いたします。ご不明な点やご心配な点がございましたら、お気軽にご相談ください。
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

export default DisclaimerPage;