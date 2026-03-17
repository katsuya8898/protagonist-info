
import { Link } from 'react-router-dom';
import { useBlogPosts } from '../../../hooks/useBlogPosts';

const getCategoryColor = (category: string) => {
  switch (category) {
    case '\u30D0\u30EA\u5CF6\u7559\u5B66':
      return 'bg-gradient-to-r from-primary to-emerald-500';
    case '\u30BB\u30D6\u5CF6\u7559\u5B66':
      return 'bg-gradient-to-r from-sky-500 to-cyan-500';
    case '\u8CBB\u7528\u30FB\u6E96\u5099':
      return 'bg-gradient-to-r from-amber-500 to-orange-500';
    case '\u6CBB\u5B89\u30FB\u5B89\u5168':
      return 'bg-gradient-to-r from-rose-500 to-pink-500';
    case '\u5B66\u6821\u6BD4\u8F03':
      return 'bg-gradient-to-r from-violet-500 to-indigo-500';
    default:
      return 'bg-gradient-to-r from-gray-500 to-gray-600';
  }
};

const LatestBlog = () => {
  const { blogs, loading } = useBlogPosts(3);

  return (
    <section className="py-28 bg-gradient-to-b from-beige-50 to-sand-100 relative overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-80 h-80 bg-accent/5 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
          <div>
            <span className="inline-block text-primary text-sm font-semibold tracking-widest uppercase mb-4">
              Blog
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              最新の留学情報
            </h2>
            <p className="text-lg text-gray-600">
              留学に役立つ情報をお届けします
            </p>
          </div>
          <Link
            to="/blog"
            className="hidden md:inline-flex items-center gap-2 text-primary font-semibold hover:text-primary/80 transition-colors cursor-pointer whitespace-nowrap group mt-4 md:mt-0"
          >
            ブログ一覧へ
            <i className="ri-arrow-right-line group-hover:translate-x-1 transition-transform"></i>
          </Link>
        </div>

        {loading ? (
          <div className="flex justify-center items-center py-20">
            <div className="w-10 h-10 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
          </div>
        ) : (
          <div className="grid md:grid-cols-3 gap-8">
            {blogs.map((blog) => (
              <a
                key={blog.id}
                href={blog.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative block"
              >
                {/* Glow Effect */}
                <div className="absolute -inset-1 bg-gradient-to-r from-primary/20 to-accent/20 rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                
                <div className="relative bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 cursor-pointer">
                  {/* Image */}
                  <div className="relative h-56 overflow-hidden">
                    <img
                      src={blog.image}
                      alt={blog.title}
                      className="w-full h-full object-cover object-top transform group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"></div>
                    
                    {/* Category Badge */}
                    <div className="absolute top-4 left-4">
                      <span className={`${getCategoryColor(blog.category)} text-white px-4 py-1.5 rounded-full text-xs font-semibold shadow-lg`}>
                        {blog.category}
                      </span>
                    </div>
                  </div>
                  
                  {/* Content */}
                  <div className="p-6">
                    <h3 className="text-lg font-bold text-gray-900 mb-4 line-clamp-2 leading-snug group-hover:text-primary transition-colors">
                      {blog.title}
                    </h3>
                    <div className="flex items-center justify-end">
                      <span className="text-primary font-medium text-sm flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        記事を読む
                        <i className="ri-arrow-right-line"></i>
                      </span>
                    </div>
                  </div>
                </div>
              </a>
            ))}
          </div>
        )}

        <div className="mt-12 text-center md:hidden">
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 bg-primary/10 text-primary px-6 py-3 rounded-full font-semibold hover:bg-primary/20 transition-colors cursor-pointer"
          >
            ブログ一覧へ
            <i className="ri-arrow-right-line"></i>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default LatestBlog;
