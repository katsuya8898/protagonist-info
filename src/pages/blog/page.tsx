import { useEffect, useState } from 'react';
import Header from '../../components/feature/Header';
import Footer from '../../components/feature/Footer';
import { useBlogPosts } from '../../hooks/useBlogPosts';

const BlogPage = () => {
  const [activeCategory, setActiveCategory] = useState('\u3059\u3079\u3066');
  const { blogs, loading } = useBlogPosts();

  useEffect(() => {
    document.title = '\u30D6\u30ED\u30B0 | PROTAGONIST. \u30D0\u30EA\u5CF6\u30FB\u30BB\u30D6\u5CF6\u7559\u5B66\u60C5\u5831';
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute(
        'content',
        'PROTAGONIST.\u306E\u7559\u5B66\u30D6\u30ED\u30B0\u3002\u30D0\u30EA\u5CF6\u7559\u5B66\u30FB\u30BB\u30D6\u5CF6\u7559\u5B66\u306E\u9B45\u529B\u3001\u8CBB\u7528\u3001\u6CBB\u5B89\u3001\u30D3\u30B6\u60C5\u5831\u306A\u3069\u3001\u7559\u5B66\u306B\u5F79\u7ACB\u3064\u6700\u65B0\u8A18\u4E8B\u3092\u63B2\u8F09\u3057\u3066\u3044\u307E\u3059\u3002'
      );
    }
  }, []);

  const categories = ['\u3059\u3079\u3066', '\u30D0\u30EA\u5CF6\u7559\u5B66', '\u30BB\u30D6\u5CF6\u7559\u5B66', '\u8CBB\u7528\u30FB\u6E96\u5099', '\u6CBB\u5B89\u30FB\u5B89\u5168', '\u5B66\u6821\u6BD4\u8F03'];

  const filteredBlogs =
    activeCategory === '\u3059\u3079\u3066' ? blogs : blogs.filter((blog) => blog.category === activeCategory);

  const getCategoryColor = (category: string) => {
    switch (category) {
      case '\u30D0\u30EA\u5CF6\u7559\u5B66':
        return 'bg-emerald-100 text-emerald-700';
      case '\u30BB\u30D6\u5CF6\u7559\u5B66':
        return 'bg-blue-100 text-blue-700';
      case '\u8CBB\u7528\u30FB\u6E96\u5099':
        return 'bg-amber-100 text-amber-700';
      case '\u6CBB\u5B89\u30FB\u5B89\u5168':
        return 'bg-rose-100 text-rose-700';
      case '\u5B66\u6821\u6BD4\u8F03':
        return 'bg-sky-100 text-sky-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <div className="min-h-screen bg-sand-50">
      <Header />
      <main>
        {/* Page Header */}
        <section className="pt-32 pb-16 bg-beige-50">
          <div className="container mx-auto px-6">
            <span className="inline-block text-primary text-sm font-semibold tracking-widest uppercase mb-4">
              Blog
            </span>
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-4">留学情報ブログ</h1>
            <p className="text-xl text-gray-800">バリ島・セブ島留学に役立つリアルな情報をお届けします</p>
          </div>
        </section>

        {/* Category Filter */}
        <section className="py-6 bg-sand-100 sticky top-20 z-40 border-b border-beige-200">
          <div className="container mx-auto px-6">
            <div className="flex items-center space-x-3 overflow-x-auto pb-2">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className={`px-6 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all cursor-pointer ${
                    activeCategory === category
                      ? 'bg-primary text-white'
                      : 'bg-white text-gray-700 hover:bg-beige-50'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Blog Grid */}
        <section className="py-16 bg-gradient-to-b from-sand-100 via-beige-50 to-sand-50">
          <div className="container mx-auto px-6">
            {loading ? (
              <div className="flex justify-center items-center py-20">
                <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
              </div>
            ) : (
              <>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {filteredBlogs.map((blog) => (
                    <a
                      key={blog.id}
                      href={blog.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 cursor-pointer block"
                    >
                      <div className="relative h-56 overflow-hidden">
                        <img
                          src={blog.image}
                          alt={blog.title}
                          className="w-full h-full object-cover object-top transform group-hover:scale-105 transition-transform duration-700"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent"></div>
                        <div className="absolute top-4 left-4">
                          <span className={`${getCategoryColor(blog.category)} px-3 py-1 rounded-full text-xs font-semibold`}>
                            {blog.category}
                          </span>
                        </div>
                      </div>
                      <div className="p-6">
                        <h2 className="text-lg font-bold text-gray-900 mb-3 line-clamp-2 leading-snug group-hover:text-primary transition-colors">
                          {blog.title}
                        </h2>
                        <p className="text-gray-600 text-sm mb-4 line-clamp-2 leading-relaxed">{blog.excerpt}</p>
                        <div className="flex items-center text-primary text-sm font-medium">
                          <span>記事を読む</span>
                          <i className="ri-arrow-right-line ml-1 group-hover:translate-x-1 transition-transform"></i>
                        </div>
                      </div>
                    </a>
                  ))}
                </div>

                {filteredBlogs.length === 0 && (
                  <div className="text-center py-20">
                    <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <i className="ri-article-line text-3xl text-gray-400"></i>
                    </div>
                    <p className="text-gray-500 text-lg">このカテゴリの記事はまだありません</p>
                  </div>
                )}
              </>
            )}
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-24 bg-gradient-to-br from-primary via-primary to-primary/80">
          <div className="container mx-auto px-6 text-center">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              留学について<br className="md:hidden" />もっと知りたい方へ
            </h2>
            <p className="text-xl text-white/90 mb-10">LINEで気軽にご相談ください</p>
            <a
              href="https://lin.ee/oEhBlzd"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-3 bg-white text-primary px-12 py-5 rounded-full text-lg font-bold hover:bg-gray-50 transition-all hover:scale-105 shadow-2xl whitespace-nowrap cursor-pointer"
            >
              <i className="ri-line-fill text-2xl"></i>
              <span>LINE で無料相談</span>
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default BlogPage;
