/**
 * Zod Validation Schemas
 * Reusable validation schemas for forms across the application.
 * Import any schema from here into your form component or hook.
 */

import { z } from 'zod';

// ── Login Form Schema ──────────────────────────────
export const loginSchema = z.object({
    username: z.string().min(1, 'Username is required'),
    password: z.string().min(1, 'Password is required'),
});

// ── Product Schema ─────────────────────────────────
export const productSchema = z.object({
    name: z.string().min(1, 'Product name is required'),
    price: z.number().positive('Price must be greater than 0'),
    barcode: z.string().optional(),
    category: z.string().optional(),
    stock: z.number().int().min(0, 'Stock cannot be negative').default(0),
});

// ── Customer Schema ────────────────────────────────
export const customerSchema = z.object({
    name: z.string().min(1, 'Customer name is required'),
    phone: z.string().optional(),
    email: z.string().email('Invalid email').optional().or(z.literal('')),
    address: z.string().optional(),
});

// ── Store Settings Schema ──────────────────────────
export const storeSettingsSchema = z.object({
    storeName: z.string().min(1, 'Store name is required'),
    phone: z.string().optional(),
    address: z.string().optional(),
    taxNumber: z.string().optional(),
    taxRate: z.number().min(0).max(100).default(0),
});
