import { z } from "zod";

export const couponSchema = z.object({
  code: z.string().min(3).max(20).transform((v) => v.toUpperCase()),
  type: z.enum(["PERCENTAGE", "FIXED"]),
  value: z.number().positive(),
  minOrderValue: z.number().optional(),
  maxDiscount: z.number().optional(),
  maxUses: z.number().int().positive().optional(),
  expiresAt: z.string().optional(),
});
