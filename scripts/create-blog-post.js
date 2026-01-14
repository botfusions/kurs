const fs = require('fs');
const path = require('path');
const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

const MAIN_BLOG_DIR = path.join(__dirname, '../pages/blog');

function slugify(text) {
    return text
        .toString()
        .toLowerCase()
        .replace(/\s+/g, '-')           // Replace spaces with -
        .replace(/[^\w\u00C0-\u00FF\-]+/g, '') // Remove all non-word chars
        .replace(/\-\-+/g, '-')         // Replace multiple - with single -
        .replace(/^-+/, '')             // Trim - from start of text
        .replace(/-+$/, '');            // Trim - from end of text
}

const askQuestion = (query) => new Promise((resolve) => rl.question(query, resolve));

async function main() {
    console.log('🚀 Antigravity Blog Post Creator');
    console.log('--------------------------------');

    try {
        // 1. Language Selection
        let lang = '';
        while (lang !== 'en' && lang !== 'tr') {
            lang = await askQuestion('Select language (en/tr): ');
            lang = lang.trim().toLowerCase();
        }

        // 2. Source Type (Twitter vs Manual)
        // Note: Fetching actual content from Twitter requires scraping or an API key which might be limited.
        // For this version, we will focus on metadata entry, but the slot for URL is here.
        const twitterUrl = await askQuestion('Twitter URL (optional, press Enter to skip): ');

        // 3. Metadata
        const title = await askQuestion('Blog Title: ');
        if (!title) {
            throw new Error('Title is required!');
        }

        const description = await askQuestion('Description (summary): ');
        const author = await askQuestion('Author Name (default: Carl Vellotti): ') || 'Carl Vellotti';
        const tags = await askQuestion('Tags (comma separated): ');
        const dateStr = new Date().toISOString().split('T')[0];

        // 4. Slug generation
        let slug = await askQuestion(`Slug (default: ${slugify(title)}): `);
        if (!slug) slug = slugify(title);

        // 5. Create File Content
        let content = `---
title: "${title}"
date: ${dateStr}
description: "${description}"
author: "${author}"
tag: "${tags}"
---

# ${title}

${twitterUrl ? `> Original Thread: [${twitterUrl}](${twitterUrl})\n\n` : ''}
Write your content here...
`;

        // 6. Write File
        const targetDir = path.join(MAIN_BLOG_DIR, lang);
        const targetFile = path.join(targetDir, `${slug}.mdx`);

        // Ensure directory exists
        if (!fs.existsSync(targetDir)) {
            fs.mkdirSync(targetDir, { recursive: true });
        }

        if (fs.existsSync(targetFile)) {
            const overwrite = await askQuestion('File already exists. Overwrite? (y/n): ');
            if (overwrite.toLowerCase() !== 'y') {
                console.log('Cancelled.');
                process.exit(0);
            }
        }

        fs.writeFileSync(targetFile, content);
        console.log(`\n✅ Blog post created successfully:`);
        console.log(targetFile);

    } catch (error) {
        console.error('Error:', error.message);
    } finally {
        rl.close();
    }
}

main();
