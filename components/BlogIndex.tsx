import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
// @ts-ignore
import { getPagesUnderRoute } from 'nextra/context';

interface FrontMatter {
    title?: string;
    date?: string;
    description?: string;
    tag?: string;
    author?: string;
    image?: string;
}

interface Page {
    kind?: string;
    name: string;
    route: string;
    frontMatter?: FrontMatter;
    meta?: any;
}

const BlogIndex = () => {
    const router = useRouter();
    const currentPath = router.pathname;
    const isTurkish = currentPath.includes('/blog/tr');
    const langPath = isTurkish ? '/blog/tr' : '/blog/en';

    const pages: Page[] = getPagesUnderRoute(langPath) || [];

    const posts = pages
        .filter((page) => page.route && page.name !== 'index' && !page.name.startsWith('_'))
        .sort((a, b) => {
            const dateA = new Date(a.frontMatter?.date || 0).getTime();
            const dateB = new Date(b.frontMatter?.date || 0).getTime();
            return dateB - dateA;
        });

    const categories = isTurkish
        ? ['Tümü', 'Yapay Zeka', 'Ürün Yönetimi', 'Teknoloji', 'Rehber']
        : ['All', 'Artificial Intelligence', 'Product Management', 'Technology', 'Guide'];

    const [activeCategory, setActiveCategory] = useState(categories[0]);

    return (
        <div className="min-h-screen bg-[#121212] font-sans antialiased text-white selection:bg-[#00ffd5] selection:text-black">

            {/* Header Section */}
            <div className="pt-20 pb-12 px-4 max-w-7xl mx-auto text-center border-b border-[#2A2B30]">
                <h1 className="text-5xl md:text-7xl font-black text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-200 to-slate-500 mb-6 tracking-tight">
                    {isTurkish ? 'Antigravity Blog' : 'Antigravity Insights'}
                </h1>
                <p className="text-lg md:text-xl text-neutral-400 max-w-2xl mx-auto font-light">
                    {isTurkish
                        ? 'Yapay zeka, ürün yönetimi ve teknoloji dünyasından en güncel analizler ve rehberler.'
                        : 'Latest insights, guides, and analysis on AI, product management, and technology.'}
                </p>
            </div>

            <div className="py-12 px-4 max-w-[1400px] mx-auto">
                <div className="grid grid-cols-1 lg:grid-cols-[300px_1fr] gap-12 items-start">

                    {/* LEFT SIDEBAR (Navigation & Filters) */}
                    <aside className="lg:sticky lg:top-24 space-y-8 hidden lg:block">

                        {/* Categories Widget */}
                        <div className="bg-[#1A1B20] rounded-2xl p-6 border border-[#2A2B30]">
                            <h3 className="text-sm font-bold text-neutral-400 uppercase tracking-wider mb-4 border-b border-[#2A2B30] pb-2">
                                {isTurkish ? 'Kategoriler' : 'Categories'}
                            </h3>
                            <div className="flex flex-col gap-2">
                                {categories.map((cat) => (
                                    <button
                                        key={cat}
                                        onClick={() => setActiveCategory(cat)}
                                        className={`text-left px-4 py-3 rounded-xl transition-all duration-200 font-medium text-sm flex items-center justify-between group ${activeCategory === cat
                                            ? 'bg-[#00ffd5]/10 text-[#00ffd5] border border-[#00ffd5]/20'
                                            : 'text-neutral-400 hover:bg-[#2A2B30] hover:text-white'
                                            }`}
                                    >
                                        {cat}
                                        {activeCategory === cat && (
                                            <span className="w-1.5 h-1.5 bg-[#00ffd5] rounded-full shadow-[0_0_5px_#00ffd5]" />
                                        )}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Newsletter / CTA Widget */}
                        <div className="bg-gradient-to-br from-[#1A1B20] to-black rounded-2xl p-6 border border-[#2A2B30] relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-24 h-24 bg-[#00ffd5] blur-[60px] opacity-10 rounded-full pointer-events-none" />
                            <h3 className="text-white font-bold text-lg mb-2 relative z-10">
                                {isTurkish ? 'Bültene Katılın' : 'Join Newsletter'}
                            </h3>
                            <p className="text-neutral-500 text-sm mb-4 relative z-10 leading-relaxed">
                                {isTurkish
                                    ? 'En yeni içerikleri ilk siz okuyun.'
                                    : 'Get the latest posts delivered to your inbox.'}
                            </p>
                            <button className="w-full py-2.5 bg-[#00ffd5] text-black font-bold text-sm rounded-lg hover:shadow-[0_0_15px_rgba(0,255,213,0.3)] transition-shadow relative z-10">
                                {isTurkish ? 'Abone Ol' : 'Subscribe'}
                            </button>
                        </div>
                    </aside>


                    {/* RIGHT CONTENT (Blog Posts List) */}
                    <div className="w-full" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '60px 40px' }}>
                        {posts.map((post) => {
                            const hasImage = !!post.frontMatter?.image;
                            const formattedDate = post.frontMatter?.date
                                ? new Date(post.frontMatter.date).toLocaleDateString(isTurkish ? 'tr-TR' : 'en-US', { month: 'long', day: 'numeric', year: 'numeric' })
                                : 'Draft';

                            return (
                                <Link
                                    key={post.route}
                                    href={post.route}
                                    className="group block h-full"
                                >
                                    {/* Card Container */}
                                    <div className="h-full bg-[#1A1B20]/80 backdrop-blur-sm rounded-3xl overflow-hidden border border-white/10 hover:border-[#00ffd5]/50 transition-all duration-500 ease-out flex flex-col shadow-lg shadow-black/40 hover:shadow-[0_30px_60px_-10px_rgba(0,255,213,0.1)] hover:-translate-y-3 relative group-hover:bg-[#202126]">

                                        {/* Image Section */}
                                        <div className="relative aspect-video w-full overflow-hidden">
                                            {hasImage ? (
                                                <img
                                                    src={post.frontMatter!.image}
                                                    alt={post.frontMatter!.title || post.name}
                                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                                                />
                                            ) : (
                                                <div className="absolute inset-0 bg-neutral-800 flex items-center justify-center">
                                                    <span className="text-neutral-600 font-bold text-2xl">AG</span>
                                                </div>
                                            )}

                                            {/* Tag Pill on Image (Top Left) */}
                                            {post.frontMatter?.tag && (
                                                <div className="absolute top-4 left-4">
                                                    <span className="bg-[#00ffd5] text-black font-bold text-xs px-3 py-1.5 rounded-full uppercase tracking-wide shadow-lg">
                                                        {post.frontMatter.tag}
                                                    </span>
                                                </div>
                                            )}
                                        </div>

                                        {/* Content Body */}
                                        <div className="p-6 md:p-8 flex flex-col flex-1">

                                            {/* Meta Row */}
                                            <div className="flex items-center gap-4 text-xs font-medium text-neutral-400 mb-4">
                                                <div className="flex items-center gap-2">
                                                    <div className="w-5 h-5 rounded-full bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center text-[8px] text-white font-bold">
                                                        {post.frontMatter?.author?.[0] || 'A'}
                                                    </div>
                                                    <span className="text-neutral-300">{post.frontMatter?.author || 'Antigravity'}</span>
                                                </div>
                                                <span className="text-neutral-600">•</span>
                                                <div className="flex items-center gap-2">
                                                    <span>{formattedDate}</span>
                                                </div>
                                            </div>

                                            {/* Title */}
                                            <h2 className="text-2xl md:text-3xl font-bold text-white mb-3 leading-tight group-hover:text-[#00ffd5] transition-colors">
                                                {post.frontMatter?.title || post.name}
                                            </h2>

                                            {/* Description */}
                                            <p className="text-neutral-400 text-sm leading-relaxed line-clamp-2 mb-6 flex-1 max-w-3xl">
                                                {post.frontMatter?.description}
                                            </p>

                                            {/* Footer: Tags & Read More */}
                                            <div className="pt-6 border-t border-[#2A2B30] flex items-center justify-between mt-auto">
                                                <div className="flex gap-2">
                                                    <span className="px-3 py-1 bg-[#2A2B30] text-neutral-400 text-[10px] uppercase font-bold rounded-lg group-hover:bg-[#3A3B40] transition-colors">
                                                        {post.frontMatter?.tag || 'Makale'}
                                                    </span>
                                                </div>

                                                <div className="flex items-center text-white text-xs font-bold uppercase tracking-wider group-hover:text-[#00ffd5] transition-colors">
                                                    {isTurkish ? 'Yazıyı Oku' : 'Read Article'}
                                                    <svg className="w-4 h-4 ml-2 transform group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                                    </svg>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </Link>
                            );
                        })}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default BlogIndex;
