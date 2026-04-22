import { defineCollection } from 'astro/content/config';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const example = defineCollection({
    loader: glob({
        base: './src/content',
        pattern: '**/*.{md,mdx}',
    }),
    schema: z.object({
        foo: z.number(),
        bar: z.number(),
    }),
});

export const collections = {
    example,
};

