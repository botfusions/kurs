import React from 'react'
import Link from 'next/link'
import { useRouter } from 'next/router'
import { useConfig } from 'nextra-theme-docs'
import { getPagesUnderRoute } from 'nextra/context'

const BlogPostHeader = () => {
    const { frontMatter } = useConfig()
    const router = useRouter()
    const isTurkish = router.pathname.includes('/blog/tr')

    if (!frontMatter) return null;

    return (
        <div className="relative mb-12 lg:mb-20">
            {/* Back Button */}
            <div className="absolute top-0 left-0 z-30 p-4 lg:p-12">
                <Link
                    href={isTurkish ? "/blog/tr" : "/blog/en"}
                    className="inline-flex items-center px-4 py-2 rounded-full bg-black/50 backdrop-blur-md border border-white/10 text-white text-sm font-medium hover:bg-[#00ffcc] hover:text-black hover:border-[#00ffcc] transition-all duration-300 group"
                >
                    <svg className="w-4 h-4 mr-2 transform group-hover:-translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                    </svg>
                    {isTurkish ? 'Geri' : 'Back'}
                </Link>
            </div>

            {/* Hero Section */}
            <div className="relative w-full aspect-[21/9] lg:aspect-[2.5/1] rounded-3xl overflow-hidden shadow-2xl shadow-purple-900/20 border border-white/5 mx-auto max-w-[1200px]">
                {frontMatter.image ? (
                    <img
                        src={frontMatter.image}
                        alt={frontMatter.title}
                        className="w-full h-full object-cover"
                    />
                ) : (
                    <div className="w-full h-full bg-gradient-to-br from-[#1a1a1a] to-[#0a0a0a] flex items-center justify-center">
                        <span className="text-white/20 font-bold text-6xl">AG</span>
                    </div>
                )}

                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0d0d0d] via-transparent to-transparent opacity-90" />

                {/* Title Content Overlay */}
                <div className="absolute bottom-0 left-0 w-full p-6 md:p-12 lg:p-16">
                    {frontMatter.tag && (
                        <div className="mb-6">
                            <span className="px-4 py-1.5 bg-[#00ffcc] text-black text-xs font-extrabold rounded-full uppercase tracking-widest shadow-[0_0_15px_rgba(0,255,204,0.4)]">
                                {frontMatter.tag}
                            </span>
                        </div>
                    )}
                    <h1 className="text-3xl md:text-5xl lg:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-white via-white to-slate-400 mb-6 leading-tight max-w-4xl drop-shadow-md">
                        {frontMatter.title}
                    </h1>

                    <div className="flex flex-wrap items-center gap-6 text-sm text-neutral-400">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-[#ec4899] to-[#8b5cf6] flex items-center justify-center text-white font-bold text-xs uppercase shadow-lg border border-white/20">
                                {frontMatter.author?.[0] || 'A'}
                            </div>
                            <span className="font-bold text-white tracking-wide">{frontMatter.author || 'Antigravity Team'}</span>
                        </div>
                        <span className="w-1.5 h-1.5 bg-[#00ffcc] rounded-full shadow-[0_0_5px_#00ffcc]" />
                        <time className="font-mono text-[#00ffcc]">
                            {frontMatter.date ? new Date(frontMatter.date).toLocaleDateString(isTurkish ? 'tr-TR' : 'en-US', { year: 'numeric', month: 'long', day: 'numeric' }) : ''}
                        </time>
                    </div>
                </div>
            </div>
        </div>
    )
}

const BlogPostLayout = ({ children }: { children: React.ReactNode }) => {
    const router = useRouter()
    const isTurkish = router.pathname.includes('/blog/tr')
    const langPath = isTurkish ? '/blog/tr' : '/blog/en'

    const pages = getPagesUnderRoute(langPath) || []
    const posts = pages
        .filter((page: any) => page.route && page.name !== 'index' && !page.name.startsWith('_'))
        .sort((a: any, b: any) => {
            const dateA = new Date(a.frontMatter?.date || 0).getTime()
            const dateB = new Date(b.frontMatter?.date || 0).getTime()
            return dateB - dateA
        })
        .slice(0, 4)

    return (
        <div className="min-h-screen bg-[#0d0d0d] font-sans text-slate-300 selection:bg-[#00ffcc] selection:text-black">
            <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-12">

                <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-16 lg:gap-24 relative">

                    {/* Main Content Area */}
                    <article className="min-w-0">
                        <BlogPostHeader />

                        <div className="max-w-[1000px] mx-auto px-2 md:px-6">
                            <div className="prose prose-lg dark:prose-invert max-w-none
                                prose-headings:font-black prose-headings:tracking-tighter prose-headings:text-white 
                                prose-h1:text-4xl prose-h2:text-3xl prose-h3:text-2xl 
                                prose-h2:mt-16 prose-h2:mb-6 prose-h2:border-l-4 prose-h2:border-[#00ffcc] prose-h2:pl-6
                                prose-p:text-slate-300 prose-p:leading-8 prose-p:font-light prose-p:text-lg prose-p:mb-8
                                prose-strong:text-white prose-strong:font-bold
                                prose-a:text-[#00ffcc] prose-a:font-bold prose-a:no-underline hover:prose-a:underline hover:prose-a:text-[#8b5cf6] transition-colors
                                prose-blockquote:border-l-[#8b5cf6] prose-blockquote:bg-[#1a1a1a] prose-blockquote:py-6 prose-blockquote:px-8 prose-blockquote:rounded-r-2xl prose-blockquote:not-italic prose-blockquote:text-slate-200
                                prose-code:text-[#00ffcc] prose-code:bg-[#121212] prose-code:px-2 prose-code:py-1 prose-code:rounded-md prose-code:font-mono prose-code:before:content-none prose-code:after:content-none
                                prose-pre:bg-[#121212] prose-pre:border prose-pre:border-white/10 prose-pre:rounded-2xl prose-pre:shadow-2xl
                                prose-li:text-slate-300 prose-li:marker:text-[#00ffcc]
                                prose-img:rounded-3xl prose-img:shadow-2xl prose-img:border prose-img:border-white/5
                                ">
                                {children}
                            </div>
                        </div>
                    </article>

                    {/* Sidebar */}
                    <aside className="hidden lg:block space-y-12">
                        <div className="sticky top-12">
                            {/* Author Box */}
                            <div className="p-8 rounded-3xl bg-[#121212] border border-white/5 shadow-2xl mb-12 relative overflow-hidden group">
                                <div className="absolute top-0 right-0 w-32 h-32 bg-[#00ffcc] blur-[80px] opacity-10 rounded-full pointer-events-none" />
                                <h4 className="font-bold text-xl text-white mb-6 flex items-center gap-3">
                                    <span className="w-2 h-8 bg-gradient-to-b from-[#ec4899] to-[#8b5cf6] rounded-full" />
                                    {isTurkish ? 'Bülten' : 'Newsletter'}
                                </h4>
                                <p className="text-slate-400 mb-8 leading-relaxed font-light">
                                    {isTurkish
                                        ? 'Yapay zeka ve ürün yönetimi dünyasındaki en son gelişmeleri takip edin.'
                                        : 'Stay ahead of the curve with our latest insights on AI and Product Management.'}
                                </p>
                                <button className="w-full py-4 px-6 bg-gradient-to-r from-[#ec4899] to-[#8b5cf6] text-white font-bold text-sm rounded-xl hover:shadow-[0_0_20px_rgba(236,72,153,0.4)] transition-all transform hover:-translate-y-1">
                                    {isTurkish ? 'Abone Ol' : 'Subscribe Now'}
                                </button>
                            </div>

                            {/* Recent Posts */}
                            <div>
                                <h3 className="font-bold text-xl text-white mb-8 flex items-center gap-3">
                                    <span className="w-2 h-8 bg-[#00ffcc] rounded-full" />
                                    {isTurkish ? 'Son Yazılar' : 'Recent Posts'}
                                </h3>

                                <div className="space-y-6">
                                    {posts.map((post: any) => {
                                        const hasImage = post.frontMatter?.image;
                                        return (
                                            <Link
                                                key={post.route}
                                                href={post.route}
                                                className="group flex gap-5 items-start p-4 rounded-2xl transition-all duration-300 hover:bg-[#1a1a1a] border border-transparent hover:border-white/5"
                                            >
                                                <div className="w-24 h-24 shrink-0 rounded-xl overflow-hidden relative shadow-lg group-hover:shadow-[#00ffcc]/10">
                                                    {hasImage ? (
                                                        <img src={post.frontMatter.image} alt="" className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500" />
                                                    ) : (
                                                        <div className="w-full h-full bg-neutral-800 flex items-center justify-center">
                                                            <span className="text-white/20 font-bold">AG</span>
                                                        </div>
                                                    )}
                                                </div>
                                                <div className="flex-1 py-1">
                                                    <span className="text-[10px] uppercase tracking-wider text-[#00ffcc] font-bold mb-2 block">
                                                        {post.frontMatter?.tag || 'Article'}
                                                    </span>
                                                    <h4 className="text-sm font-bold text-white group-hover:text-[#00ffcc] transition-colors leading-snug line-clamp-2">
                                                        {post.frontMatter?.title || post.name}
                                                    </h4>
                                                </div>
                                            </Link>
                                        )
                                    })}
                                </div>
                            </div>
                        </div>
                    </aside>
                </div>
            </div>
        </div>
    )
}

export default BlogPostLayout
