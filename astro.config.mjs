import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import remarkGfm from 'remark-gfm';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';

export default defineConfig({
  site: 'https://loong-kid.github.io',
  base: '/industry-books',
  trailingSlash: 'always',
  // 2026-12-23 「HBM과 첨단 패키징」을 「D램과 HBM의 역사」에 합치면서 옛 주소를 새 장으로 돌린다
  redirects: {
    '/hbm': '/industry-books/dram/',
    '/dram/hbm': '/industry-books/dram/package/',
    '/hbm/overview': '/industry-books/dram/package/',
    '/hbm/china': '/industry-books/dram/china/',
    '/hbm/ledger': '/industry-books/dram/ledger/',
    '/hbm/next': '/industry-books/dram/outlook/',
    '/hbm/money': '/industry-books/dram/supercycle/',
    '/hbm/units': '/industry-books/dram/units/',
    '/hbm/timeline': '/industry-books/dram/timeline/',
    '/hbm/glossary': '/industry-books/dram/glossary/',
    '/hbm/open-questions': '/industry-books/dram/open-questions/',
    '/hbm/memory-wall': '/industry-books/dram/memory-wall/',
    '/hbm/package-basics': '/industry-books/dram/package-basics/',
    '/hbm/tsv': '/industry-books/dram/tsv/',
    '/hbm/bonding': '/industry-books/dram/bonding/',
    '/hbm/hybrid': '/industry-books/dram/hybrid/',
    '/hbm/birth': '/industry-books/dram/birth/',
    '/hbm/hbm2': '/industry-books/dram/hbm2/',
    '/hbm/hbm3': '/industry-books/dram/hbm3/',
    '/hbm/hbm3e': '/industry-books/dram/hbm3e/',
    '/hbm/hbm4': '/industry-books/dram/hbm4/',
    '/hbm/cowos': '/industry-books/dram/cowos/',
    '/hbm/rivals': '/industry-books/dram/rivals/',
    '/hbm/chiplet': '/industry-books/dram/chiplet/',
    '/hbm/substrate': '/industry-books/dram/substrate/',
    '/hbm/equipment': '/industry-books/dram/equipment/',
    '/hbm/osat': '/industry-books/dram/osat/',
  },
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
