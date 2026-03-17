
import { useEffect, useState } from 'react';

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  url: string;
  image: string;
  category: string;
  publishedDate: string;
}

const categorizePost = (title: string, categories?: string[]): string => {
  const titleLower = title.toLowerCase();
  const cats = categories?.join(' ').toLowerCase() || '';
  const combined = titleLower + ' ' + cats;

  if (combined.includes('\u30BB\u30D6') || combined.includes('cebu') || combined.includes('\u30D5\u30A3\u30EA\u30D4\u30F3') || combined.includes('philippines')) {
    return '\u30BB\u30D6\u5CF6\u7559\u5B66';
  }
  if (combined.includes('\u30D0\u30EA') || combined.includes('bali')) {
    return '\u30D0\u30EA\u5CF6\u7559\u5B66';
  }
  if (combined.includes('\u8CBB\u7528') || combined.includes('\u6E96\u5099') || combined.includes('\u30D3\u30B6') || combined.includes('\u30C1\u30A7\u30C3\u30AF\u30EA\u30B9\u30C8') || combined.includes('visa')) {
    return '\u8CBB\u7528\u30FB\u6E96\u5099';
  }
  if (combined.includes('\u6CBB\u5B89') || combined.includes('\u5B89\u5168') || combined.includes('\u30C8\u30E9\u30D6\u30EB') || combined.includes('safe')) {
    return '\u6CBB\u5B89\u30FB\u5B89\u5168';
  }
  if (combined.includes('\u6BD4\u8F03') || combined.includes('\u5B66\u6821') || combined.includes('vs') || combined.includes('school')) {
    return '\u5B66\u6821\u6BD4\u8F03';
  }
  return '\u30D0\u30EA\u5CF6\u7559\u5B66';
};

const fallbackBlogs: BlogPost[] = [
  {
    id: 'cebu-grab',
    title: '\u30BB\u30D6\u5CF6\u7559\u5B66\u306E\u79FB\u52D5\u306FGrab\u3067\u30E9\u30AF\u306B\u306A\u308B\uFF5C\u5230\u7740\u5F8C\u306B\u56F0\u3089\u306A\u3044\u4F7F\u3044\u65B9\u30FB\u6599\u91D1\u30FB\u5B89\u5168\u5BFE\u7B56',
    category: '\u30BB\u30D6\u5CF6\u7559\u5B66',
    excerpt: '\u30BB\u30D6\u5CF6\u7559\u5B66\u4E2D\u306E\u79FB\u52D5\u624B\u6BB5\u3068\u3057\u3066\u6B20\u304B\u305B\u306A\u3044Grab\u3002\u5230\u7740\u5F8C\u3059\u3050\u306B\u4F7F\u3048\u308B\u3088\u3046\u306B\u3001\u767B\u9332\u65B9\u6CD5\u304B\u3089\u6599\u91D1\u76EE\u5B89\u3001\u5B89\u5168\u306B\u4F7F\u3046\u30B3\u30C4\u307E\u3067\u89E3\u8AAC\u3057\u307E\u3059\u3002',
    image: 'https://static.wixstatic.com/media/nsplsh_5a41237441eb48d88533c1e34f707fa5~mv2.jpg/v1/fill/w_600,h_400,fp_0.50_0.50,q_90,enc_avif,quality_auto/file.png',
    url: 'https://www.protagonist-ryugaku.com/post/cebu-grab-guide-student',
    publishedDate: '2026-02-17'
  },
  {
    id: '1',
    title: '\u30D0\u30EA\u5CF6\u7559\u5B66\u306E\u9B45\u529B\u3068\u30E1\u30EA\u30C3\u30C8\u3092\u5FB9\u5E95\u89E3\u8AAC',
    category: '\u30D0\u30EA\u5CF6\u7559\u5B66',
    excerpt: '\u30D0\u30EA\u5CF6\u7559\u5B66\u306E\u30E1\u30EA\u30C3\u30C8\u306F\u300C\u82F1\u8A9E\u00D7\u30EA\u30D5\u30EC\u30C3\u30B7\u30E5\u00D7\u8CBB\u7528\u5BFE\u52B9\u679C\u300D\u3092\u540C\u6642\u306B\u53D6\u308A\u306B\u3044\u3051\u308B\u3053\u3068\u3002\u5FC3\u8EAB\u3092\u6574\u3048\u306A\u304C\u3089\u8A9E\u5B66\u3092\u5B66\u3079\u308B\u74B0\u5883\u304C\u6574\u3063\u3066\u3044\u307E\u3059\u3002',
    image: 'https://static.wixstatic.com/media/nsplsh_e88e32d16a374b42a546419f0be5b528~mv2.jpg/v1/fill/w_600,h_400,fp_0.50_0.50,q_90,enc_avif,quality_auto/nsplsh_e88e32d16a374b42a546419f0be5b528~mv2.jpg',
    url: 'https://www.protagonist-ryugaku.com/post/bali-ryugaku-merit',
    publishedDate: '2026-02-05'
  },
  {
    id: '2',
    title: '\u30102026\u5E74\u6700\u65B0\u7248\u3011\u30D0\u30EA\u5CF6\u30FB\u30BB\u30D6\u5CF6\u7559\u5B66\u306E\u671F\u9593\u306F\u4F55\u30F6\u6708\u304C\u6B63\u89E3\uFF1F1\u30F6\u6708\u30FB2\u30F6\u6708\u30FB3\u30F6\u6708\u306E\u9078\u3073\u65B9',
    category: '\u8CBB\u7528\u30FB\u6E96\u5099',
    excerpt: '\u7559\u5B66\u671F\u9593\u3063\u3066\u4F55\u30AB\u6708\u3044\u3051\u3070\u3044\u3044\u306E\uFF1F\u671F\u9593\u306B\u3088\u3063\u3066\u3069\u308C\u304F\u3089\u3044\u306E\u82F1\u8A9E\u529B\u5411\u4E0A\u304C\u898B\u8FBC\u3081\u308B\u304B\u3001\u7D4C\u9A13\u3092\u542B\u3081\u3066\u304A\u8A71\u3057\u3057\u3066\u3044\u304D\u307E\u3059\u3002',
    image: 'https://static.wixstatic.com/media/nsplsh_faadc767f6034b5d829c05c36d297f67~mv2.jpg/v1/fill/w_600,h_400,fp_0.50_0.50,q_90,enc_avif,quality_auto/nsplsh_faadc767f6034b5d829c05c36d297f67~mv2.jpg',
    url: 'https://www.protagonist-ryugaku.com/post/bali-cebu-ryugaku-kikan',
    publishedDate: '2026-01-28'
  },
  {
    id: '3',
    title: '\u30102026\u5E74\u6700\u65B0\u7248\u3011\u30D0\u30EA\u30D0\u30EA\u30A4\u30F3\u30B0\u30EA\u30C3\u30B7\u30E5 vs \u30D0\u30EA\u30EA\u30F3\u30AC\u30EB\u5FB9\u5E95\u6BD4\u8F03',
    category: '\u5B66\u6821\u6BD4\u8F03',
    excerpt: '\u30D0\u30EA\u5CF6\u304C\u8A87\u308B2\u5927\u4EBA\u6C17\u6821\u306B\u3064\u3044\u3066\u3001\u6388\u696D\u30B9\u30BF\u30A4\u30EB\u30FB\u8CBB\u7528\u6BD4\u8F03\u30FB\u81EA\u5206\u306B\u5408\u3046\u5B66\u6821\u306E\u9078\u3073\u65B9\u307E\u3067\u8A73\u3057\u304F\u89E3\u8AAC\u3057\u307E\u3059\u3002',
    image: 'https://static.wixstatic.com/media/nsplsh_b39307e0cfd64d8b99358647ba5500d8~mv2.jpg/v1/fill/w_600,h_400,fp_0.50_0.50,q_90,enc_avif,quality_auto/nsplsh_b39307e0cfd64d8b99358647ba5500d8~mv2.jpg',
    url: 'https://www.protagonist-ryugaku.com/post/bali-ryugaku-balibali-balilingual-hikaku',
    publishedDate: '2026-01-26'
  },
  {
    id: '4',
    title: '\u3010\u6CBB\u5B89\u306E\u8A18\u4E8B\u306E\u7D9A\u304D\u3011\u30D0\u30EA\u5CF6\u7559\u5B66\u306E\u591C\u306E\u79FB\u52D5\uFF5C\u5B89\u5FC3\u3057\u3066\u66AE\u3089\u3059\u300C\u591C\u306F\u6B69\u304B\u306A\u3044\u300D\u751F\u6D3B\u5C0E\u7DDA',
    category: '\u6CBB\u5B89\u30FB\u5B89\u5168',
    excerpt: '\u591C\u306B\u30B3\u30F3\u30D3\u30CB\u884C\u304D\u305F\u304F\u306A\u3063\u305F\u3089\uFF1F\u5BEE\u307E\u3067\u3069\u3046\u5E30\u308B\uFF1F\u73FE\u5730\u3067\u8FF7\u3044\u304C\u3061\u306A\u5834\u9762\u3092\u6E1B\u3089\u3059\u305F\u3081\u306B\u3001\u591C\u306E\u52D5\u304D\u65B9\u3092\u30B7\u30F3\u30D7\u30EB\u306B\u6574\u7406\u3057\u307E\u3059\u3002',
    image: 'https://static.wixstatic.com/media/nsplsh_8e9ab8072ff844b78fd2c532f0d00ace~mv2.jpg/v1/fill/w_600,h_400,fp_0.50_0.50,q_90,enc_avif,quality_auto/nsplsh_8e9ab8072ff844b78fd2c532f0d00ace~mv2.jpg',
    url: 'https://www.protagonist-ryugaku.com/post/bali-studyabroad-night-transport-guide',
    publishedDate: '2026-01-23'
  },
  {
    id: '5',
    title: '\u30D0\u30EA\u5CF6\u7559\u5B66\u306E\u51FA\u767A\u524D\u30C1\u30A7\u30C3\u30AF\u30EA\u30B9\u30C8\uFF5C\u5B89\u5FC3\u306E\u305F\u3081\u306B\u201C\u3053\u308C\u3060\u3051\u201D\u6E96\u5099',
    category: '\u8CBB\u7528\u30FB\u6E96\u5099',
    excerpt: '\u51FA\u767A\u524D\u306B\u3084\u308B\u3079\u304D\u3053\u3068\u3092\u5FC5\u8981\u6700\u4F4E\u9650\u3060\u3051\u306B\u7D5E\u3063\u305F\u30C1\u30A7\u30C3\u30AF\u30EA\u30B9\u30C8\u3002\u30B9\u30AF\u30B7\u30E7\u3057\u3066\u51FA\u767A\u524D\u306B\u898B\u8FD4\u3059\u3060\u3051\u3067OK\u3002',
    image: 'https://static.wixstatic.com/media/nsplsh_446547485854315136716b~mv2.jpg/v1/fill/w_600,h_400,fp_0.50_0.50,q_90,enc_avif,quality_auto/nsplsh_446547485854315136716b~mv2.jpg',
    url: 'https://www.protagonist-ryugaku.com/post/bali-study-abroad-predeparture-checklist',
    publishedDate: '2026-01-22'
  },
  {
    id: '6',
    title: '\u30D0\u30EA\u5CF6\u7559\u5B66\u306E\u300C\u3082\u3057\u3082\u300D\u306B\u5099\u3048\u308B\u4FDD\u5B58\u7248\uFF5C\u30B9\u30DE\u30DB\u7D1B\u5931\u30FB\u4F53\u8ABF\u4E0D\u826F\u30FB\u30AB\u30FC\u30C9\u505C\u6B62\u30FB\u30D1\u30B9\u30DD\u30FC\u30C8\u2026\u624B\u9806\u307E\u3068\u3081',
    category: '\u6CBB\u5B89\u30FB\u5B89\u5168',
    excerpt: '\u4E07\u304C\u4E00\u30C8\u30E9\u30D6\u30EB\u306B\u5DFB\u304D\u8FBC\u307E\u308C\u305F\u969B\u306E\u5BFE\u7B56\u65B9\u6CD5\u3092\u5177\u4F53\u7684\u306B\u8A18\u8F09\u3002\u4E8B\u524D\u306B\u77E5\u3063\u3066\u3044\u308B\u304B\u3044\u306A\u3044\u304B\u3067\u5B89\u5FC3\u611F\u304C\u5168\u7136\u5909\u308F\u308A\u307E\u3059\u3002',
    image: 'https://static.wixstatic.com/media/nsplsh_5ab9adf370834b0396472c60b93cd80e~mv2.jpg/v1/fill/w_600,h_400,fp_0.50_0.50,q_90,enc_avif,quality_auto/nsplsh_5ab9adf370834b0396472c60b93cd80e~mv2.jpg',
    url: 'https://www.protagonist-ryugaku.com/post/bali-study-abroad-trouble-guide',
    publishedDate: '2026-01-21'
  },
  {
    id: '7',
    title: '\u30D0\u30EA\u5CF6\u7559\u5B66\u306F\u5973\u6027\u3072\u3068\u308A\u3067\u3082\u5927\u4E08\u592B\uFF1F\u6CBB\u5B89\u304C\u3044\u3044\u3068\u8A00\u308F\u308C\u308B\u7406\u7531\u3068\u5B89\u5168\u30EB\u30FC\u30EB\u3010\u4FDD\u5B58\u7248\u30FB\u4E88\u9632\u7DE8\u3011',
    category: '\u6CBB\u5B89\u30FB\u5B89\u5168',
    excerpt: '\u30D0\u30EA\u5CF6\u306F\u5973\u6027\u3072\u3068\u308A\u3067\u3082\u5B89\u5FC3\u3057\u3066\u751F\u6D3B\u3067\u304D\u308B\u7559\u5B66\u5148\u3002\u5B9F\u969B\u306B\u30D0\u30EA\u5CF6\u7559\u5B66\u3092\u3055\u308C\u3066\u308B80%\u306F\u5973\u6027\u3067\u3059\u3002',
    image: 'https://static.wixstatic.com/media/nsplsh_4c60bc9876bd47d0bfae0ba7c6d6f56e~mv2.jpg/v1/fill/w_600,h_400,fp_0.50_0.50,q_90,enc_avif,quality_auto/nsplsh_4c60bc9876bd47d0bfae0ba7c6d6f56e~mv2.jpg',
    url: 'https://www.protagonist-ryugaku.com/post/bali-safe-solo-studyabroad-prevention',
    publishedDate: '2026-01-14'
  },
  {
    id: '8',
    title: '\u30102026\u5E74\u6700\u65B0\u3011\u30D0\u30EA\u5CF6\u7559\u5B66\u306E\u30D3\u30B6\uFF06\u5165\u56FD\u624B\u7D9A\u304D\u30AC\u30A4\u30C9',
    category: '\u8CBB\u7528\u30FB\u6E96\u5099',
    excerpt: '\u77ED\u671F\u301C\u9577\u671F\u307E\u3067\u306E\u30D3\u30B6\u3084\u5165\u56FD\u306B\u3064\u3044\u3066\u8FF7\u308F\u306A\u3044\u9806\u756A\u3067\u6574\u7406\u30022026\u5E74\u6642\u70B9\u306E\u6700\u65B0\u60C5\u5831\u3092\u3082\u3068\u306B\u89E3\u8AAC\u3057\u307E\u3059\u3002',
    image: 'https://static.wixstatic.com/media/nsplsh_4570654e47686974726c63~mv2.jpg/v1/fill/w_600,h_400,fp_0.50_0.50,q_90,enc_avif,quality_auto/nsplsh_4570654e47686974726c63~mv2.jpg',
    url: 'https://www.protagonist-ryugaku.com/post/bali-visa-entry-2026',
    publishedDate: '2026-01-09'
  },
  {
    id: '9',
    title: '\u30D0\u30EA\u5CF6\u7559\u5B66\u306E\u8CBB\u7528\u306F\u3044\u304F\u3089\uFF1F1\u9031\u9593\u30FB1\u30F6\u6708\u30FB2\u30F6\u6708\u30FB3\u30F6\u6708',
    category: '\u8CBB\u7528\u30FB\u6E96\u5099',
    excerpt: '\u8FF7\u3044\u304C\u6B8B\u3089\u306A\u3044\u3088\u3046\u306B\u3001\u7559\u5B66\u8CBB\u7528\u3068\u6E21\u822A\u671F\u9593\u306B\u3064\u3044\u3066\u3001\u5B66\u6821\u30D1\u30C3\u30B1\u30FC\u30B8\u3068\u5225\u9014\u304B\u304B\u308B\u3082\u306E\u306B\u5206\u3051\u3066\u6574\u7406\u3057\u307E\u3059\u3002',
    image: 'https://static.wixstatic.com/media/nsplsh_5f88c3a76f3e4c0e8a7e0187ed954dc8~mv2.jpg/v1/fill/w_600,h_400,fp_0.50_0.50,q_90,enc_avif,quality_auto/nsplsh_5f88c3a76f3e4c0e8a7e0187ed954dc8~mv2.jpg',
    url: 'https://www.protagonist-ryugaku.com/post/bali-ryugaku-hiyou',
    publishedDate: '2026-01-08'
  },
  {
    id: '10',
    title: '\u30D0\u30EA\u5CF6\u3067\u201C\u6574\u3048\u308B\u7559\u5B66\u201D\uFF5C\u30E8\u30AC\u3092\u751F\u6D3B\u306B\u53D6\u308A\u5165\u308C\u306A\u304C\u3089\u82F1\u8A9E\u3082\u4F38\u3070\u3059',
    category: '\u30D0\u30EA\u5CF6\u7559\u5B66',
    excerpt: '\u300C\u5B66\u3076\u300D\u3068\u300C\u6574\u3048\u308B\u300D\u3092\u540C\u6642\u306B\u53F6\u3048\u308B\u3002\u7559\u5B66\u3067\u63B4\u3093\u3060\u611F\u899A\u3084\u7FD2\u6163\u3092\u5E30\u56FD\u5F8C\u306E\u6BCE\u65E5\u306B\u6301\u3061\u5E30\u308C\u308B\u3053\u3068\u304C\u5927\u4E8B\u3002',
    image: 'https://static.wixstatic.com/media/nsplsh_55c9dd567472494e8eb4a867e6cc9232~mv2.jpg/v1/fill/w_600,h_400,fp_0.50_0.50,q_90,enc_avif,quality_auto/nsplsh_55c9dd567472494e8eb4a867e6cc9232~mv2.jpg',
    url: 'https://www.protagonist-ryugaku.com/post/bali-yoga-ryugaku',
    publishedDate: '2025-12-26'
  },
  {
    id: '11',
    title: '\u30D0\u30EA\u5CF6\u7559\u5B66\u5973\u6027\u306B\u304A\u3059\u3059\u3081\uFF5C\u77ED\u671F\u3067\u3082\u5B66\u3079\u308B\u65B9\u6CD5',
    category: '\u30D0\u30EA\u5CF6\u7559\u5B66',
    excerpt: '\u5229\u7528\u8005\u306E\u7D8480%\u304C\u5973\u6027\u3067\u3042\u308B\u5927\u4EBA\u6C17\u306E\u30D0\u30EA\u5CF6\u7559\u5B66\u3002\u6700\u77ED1\u9031\u9593\u304B\u3089\u53C2\u52A0\u3067\u304D\u3001\u6709\u7D66\u4F11\u6687\u3084\u9023\u4F11\u3092\u6D3B\u7528\u3057\u3084\u3059\u3044\u3067\u3059\u3002',
    image: 'https://static.wixstatic.com/media/nsplsh_5155774c5a4e6368666c6b~mv2_d_5472_3648_s_4_2.jpg/v1/fill/w_600,h_400,fp_0.50_0.50,q_90,enc_avif,quality_auto/nsplsh_5155774c5a4e6368666c6b~mv2_d_5472_3648_s_4_2.jpg',
    url: 'https://www.protagonist-ryugaku.com/post/bali-study-abroad-women',
    publishedDate: '2025-12-24'
  }
];

export const useBlogPosts = (limit?: number) => {
  const [blogs, setBlogs] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadBlogPosts();
  }, []);

  const loadBlogPosts = async () => {
    try {
      setLoading(true);

      const rssUrl = 'https://www.protagonist-ryugaku.com/blog-feed.xml';

      const proxyUrls = [
        `https://api.allorigins.win/raw?url=${encodeURIComponent(rssUrl)}`,
        `https://corsproxy.io/?${encodeURIComponent(rssUrl)}`,
      ];

      let xmlText = '';

      for (const proxyUrl of proxyUrls) {
        try {
          const response = await fetch(proxyUrl, {
            method: 'GET',
            headers: { 'Accept': 'application/xml, text/xml, */*' }
          });
          if (response.ok) {
            xmlText = await response.text();
            if (xmlText.includes('<rss') || xmlText.includes('<item>')) {
              break;
            }
            xmlText = '';
          }
        } catch {
          continue;
        }
      }

      if (xmlText) {
        const parser = new DOMParser();
        const xmlDoc = parser.parseFromString(xmlText, 'text/xml');
        const items = xmlDoc.querySelectorAll('item');

        if (items.length > 0) {
          const posts: BlogPost[] = Array.from(items).map((item, index) => {
            const title = item.querySelector('title')?.textContent || '';
            const link = item.querySelector('link')?.textContent || '';
            const pubDate = item.querySelector('pubDate')?.textContent || '';
            const description = item.querySelector('description')?.textContent || '';
            const enclosure = item.querySelector('enclosure');
            const category = categorizePost(title, []);

            let imageUrl = enclosure?.getAttribute('url') || '';
            if (imageUrl && imageUrl.includes('wixstatic.com')) {
              imageUrl = imageUrl.replace(/\/v1\/fit\/[^/]+/, '/v1/fill/w_600,h_400,fp_0.50_0.50,q_90,enc_avif,quality_auto');
            }

            let excerpt = '';
            if (description) {
              const tempDiv = document.createElement('div');
              tempDiv.innerHTML = description;
              excerpt = (tempDiv.textContent || tempDiv.innerText || '').substring(0, 150).trim();
              if (excerpt) excerpt += '...';
            }

            if (!imageUrl) {
              imageUrl = `https://readdy.ai/api/search-image?query=tropical%20island%20study%20abroad%20environment%20with%20modern%20classroom%20facilities%20and%20palm%20trees%20in%20background%2C%20bright%20natural%20lighting%2C%20professional%20education%20photography&width=600&height=400&seq=blog-fallback-${index}&orientation=landscape`;
            }

            return {
              id: item.querySelector('guid')?.textContent || `post-${index}`,
              title,
              excerpt: excerpt || '\u3053\u306E\u8A18\u4E8B\u306E\u8A73\u7D30\u306F\u30AF\u30EA\u30C3\u30AF\u3057\u3066\u3054\u89A7\u304F\u3060\u3055\u3044\u3002',
              url: link,
              image: imageUrl,
              category,
              publishedDate: pubDate
            };
          });

          posts.sort((a, b) => new Date(b.publishedDate).getTime() - new Date(a.publishedDate).getTime());

          setBlogs(limit ? posts.slice(0, limit) : posts);
          setLoading(false);
          return;
        }
      }

      // フォールバック
      const fb = limit ? fallbackBlogs.slice(0, limit) : fallbackBlogs;
      setBlogs(fb);
    } catch {
      const fb = limit ? fallbackBlogs.slice(0, limit) : fallbackBlogs;
      setBlogs(fb);
    } finally {
      setLoading(false);
    }
  };

  return { blogs, loading };
};
