import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// 장(chapter) 하나 = src/content/books/<책>/<slug>.mdx
const chapters = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/books' }),
  schema: z.object({
    title: z.string(),
    part: z.string(),            // books.ts 의 parts[].id
    order: z.number(),           // 책 전체에서의 장 번호 (부록은 100+)
    label: z.string().optional(),// 표시용 번호. 없으면 order 를 두 자리로
    question: z.string(),        // 장을 여는 질문
    goals: z.array(z.string()),  // 이 장에서 배우는 것
    status: z.enum(['outline', 'draft', 'review', 'done']),
    updated: z.coerce.date(),    // 마지막으로 손본 날
    asOf: z.coerce.date().optional(), // 본문 숫자의 기준일
  }),
});

export const collections = { chapters };
