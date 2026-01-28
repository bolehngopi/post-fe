import { defineAction } from 'astro:actions';
import { z } from 'astro/zod';
import { api } from '@/utils/api';
import { encrypt } from '@/utils/crypto';

export const server = {
  createPost: defineAction({
    accept: 'form',
    input: z.object({
      title: z.string(),
      content: z.string(),
    }),
    handler: async (input) => {
      const res = await api.post('/posts', {
        payload: encrypt({
          title: input.title,
          content: input.content,
        })
      });

      return res.data;
    }
  })
}