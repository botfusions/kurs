import React from 'react'
import Link from 'next/link'
import { useRouter } from 'next/router'
// @ts-ignore
import { getPagesUnderRoute } from 'nextra/context'

interface FrontMatter {
    title?: string
    date?: string
    description?: string
    tag?: string
    author?: string
    image?: string
}

interface Page {
    kind?: string
    name: string
    route: string
    frontMatter?: FrontMatter
    meta?: any
}

const BlogList = () => {
    const router = useRouter()
    const currentPath = router.pathname
    const isTurkish = currentPath.includes('/blog/tr')
    const langPath = isTurkish ? '/blog/tr' : '/blog/en'

    const pages: Page[] = getPagesUnderRoute(langPath) || []

    const posts = pages
        .filter((page) => page.route && page.name !== 'index' && !page.name.startsWith('_'))
        .sort((a, b) => {
            const dateA = new Date(a.frontMatter?.date || 0).getTime()
            const dateB = new Date(b.frontMatter?.date || 0).getTime()
            return dateB - dateA
        })

    // Placeholder images for posts that don't have one (cycling based on index)
    const placeholders = [
        'bg-gradient-to-br from-blue-900 to-slate-900',
        'bg-gradient-to-br from-indigo-900 to-purple-900',
        'bg-gradient-to-br from-slate-900 to-emerald-900'
    ]

    return (
        <div className="blog-list-container py-8 font-sans">
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-2">
                {posts.map((post, index) => {
                    const placeholderClass = placeholders[index % placeholders.length];
                    const hasImage = post.frontMatter?.image;

                    return (
                        <Link
                            key={post.route}
                            href={post.route}
                            className="group flex flex-col rounded-2xl bg-neutral-900 border border-neutral-800 overflow-hidden hover:border-neutral-700 transition-all duration-300 hover:shadow-2xl hover:-translate-y-1"
                        >
                            {/* Card Header (Image/Banner) */}
                            <div className={`relative h-56 w-full ${hasImage ? '' : placeholderClass}`}>
                                {hasImage ? (
                                    <img
                                        src={post.frontMatter?.image}
                                        alt={post.frontMatter?.title}
                                        className="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-opacity"
                                    />
                                ) : (
                                    <div className="w-full h-full flex items-center justify-center relative overflow-hidden">
                                        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20"></div>
                                        <svg style={{ width: '64px', height: '64px' }} className="text-white/5 group-hover:text-white/10 transition-colors transform group-hover:scale-110 duration-500" fill="currentColor" viewBox="0 0 24 24">
                                            <path d="M19 5v14H5V5h14m0-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2z" />
                                            <path d="M14.14 11.86l-3 3.87L9 13.14 6 17h12l-3.86-5.14z" />
                                        </svg>
                                    </div>
                                )}

                                {/* Floating Category Badge (Digital Academy Style) */}
                                <div className="absolute top-4 left-4">
                                    <span className="px-3 py-1 bg-cyan-400 text-black text-xs font-bold rounded-full uppercase tracking-wider shadow-lg">
                                        {post.frontMatter?.tag || 'Blog'}
                                    </span>
                                </div>
                            </div>

                            {/* Card Body */}
                            <div className="flex flex-col flex-1 p-6 md:p-8">
                                {/* Metadata Row */}
                                <div className="flex items-center space-x-4 mb-4 text-xs text-neutral-400 font-medium tracking-wide">
                                    <div className="flex items-center space-x-1.5">
                                        <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                        </svg>
                                        <span>{post.frontMatter?.author || 'Antigravity Team'}</span>
                                    </div>
                                    <div className="flex items-center space-x-1.5">
                                        <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                        </svg>
                                        <time>
                                            {post.frontMatter?.date
                                                ? new Date(post.frontMatter.date).toLocaleDateString(isTurkish ? 'tr-TR' : 'en-US', { year: 'numeric', month: 'long', day: 'numeric' })
                                                : ''}
                                        </time>
                                    </div>
                                </div>

                                {/* Title */}
                                <h3 className="text-xl md:text-2xl font-bold mb-3 text-white leading-tight group-hover:text-cyan-400 transition-colors">
                                    {post.frontMatter?.title || post.name}
                                </h3>

                                {/* Description */}
                                <p className="text-neutral-400 text-sm md:text-base leading-relaxed mb-6 line-clamp-3 flex-1">
                                    {post.frontMatter?.description || ''}
                                </p>

                                {/* Footer Action */}
                                <div className="mt-auto pt-6 border-t border-neutral-800 flex items-center justify-between">
                                    <div className="flex gap-2">
                                        {/* Optional Tags list if needed, or keep generic 'AI' tag */}
                                        <span className="flex items-center gap-1 text-[10px] uppercase font-bold text-neutral-500 border border-neutral-800 px-2 py-1 rounded bg-neutral-900/50">
                                            <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" /></svg>
                                            AI
                                        </span>
                                    </div>
                                    <span className="flex items-center gap-2 text-white text-sm font-semibold group-hover:gap-3 transition-all">
                                        {isTurkish ? 'Devamını Oku' : 'Read More'}
                                        <svg className="w-4 h-4 text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                        </svg>
                                    </span>
                                </div>
                            </div>
                        </Link>
                    )
                })}
            </div>

            {posts.length === 0 && (
                <div className="text-center py-20 text-neutral-500 dark:text-neutral-400">
                    <p className="text-lg">{isTurkish ? 'Henüz blog yazısı bulunmuyor.' : 'No blog posts yet.'}</p>
                </div>
            )}
        </div>
    )
}

export default BlogList
