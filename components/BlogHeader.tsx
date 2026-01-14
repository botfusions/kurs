
import React from 'react';

const BlogHeader = () => {
    return (
        <div className="mb-12 p-8 rounded-2xl bg-gradient-to-br from-neutral-900/50 to-neutral-800/50 border border-white/10 backdrop-blur-md shadow-2xl relative overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 to-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <h1 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-neutral-400 mb-4 relative z-10">
                Yapay Zeka ve CLI
            </h1>
            <p className="text-lg text-neutral-300 max-w-2xl relative z-10">
                Yapay Zeka araçları, CLI teknolojileri ve modern yazılım geliştirme pratikleri üzerine rehberler.
            </p>
        </div>
    );
};

export default BlogHeader;
