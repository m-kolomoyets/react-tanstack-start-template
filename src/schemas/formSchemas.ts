import z from 'zod/v4';

export const requiredStringSchema = z.string().min(1, { message: 'This field is required' });
export const positiveNumberSchema = z.number().min(0, { message: 'This field is required' });
