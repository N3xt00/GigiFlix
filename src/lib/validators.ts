import { z } from 'zod'

export const querySchema = z.object({
  q: z.string().min(1).max(100),
})

export const contentIdSchema = z.object({
  id: z.string().min(1),
  type: z.enum(['movie', 'series']),
})

export type QueryInput = z.infer<typeof querySchema>
export type ContentIdInput = z.infer<typeof contentIdSchema>
