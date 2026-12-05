import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import remarkGfm from 'remark-gfm';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';

export default defineConfig({
  site: 'https://loong-kid.github.io',
  base: '/industry-books',
  trailingSlash: 'always',
  integrations: [mdx()],
  markdown: {
    // 기본 GFM 대신 직접 넣는다: 한국어 범위 표기 "10~20"의 물결표가 취소선으로 바뀌지 않게
    gfm: false,
    remarkPlugins: [[remarkGfm, { singleTilde: false }], remarkMath],
    rehypePlugins: [rehypeKatex],
    remarkRehype: {
      footnoteLabel: '출처',
      footnoteBackLabel: '본문으로 돌아가기',
    },
  },
});
