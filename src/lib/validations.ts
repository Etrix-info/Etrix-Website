import { z } from 'zod';

// ─── Enum values (matching Prisma enums) ────────────────────────────────────

export const ServiceTypeValues = ['WEB', 'EDIT', 'IOT', 'SOCIAL', 'MULTIPLE'] as const;
export const LeadStatusValues = ['NEW', 'CONTACTED', 'QUALIFIED', 'CLOSED'] as const;
export const ProjectCategoryValues = ['WEB', 'EDIT', 'IOT', 'SOCIAL'] as const;

export type ServiceType = typeof ServiceTypeValues[number];
export type LeadStatus = typeof LeadStatusValues[number];
export type ProjectCategory = typeof ProjectCategoryValues[number];

// ─── Lead Schema ────────────────────────────────────────────────────────────

export const leadSchema = z.object({
  name: z
    .string()
    .min(2, 'Name must be at least 2 characters')
    .max(100, 'Name must be at most 100 characters'),
  email: z
    .string()
    .email('Please provide a valid email address'),
  phone: z
    .string()
    .max(20, 'Phone number is too long')
    .optional()
    .or(z.literal('')),
  serviceType: z.enum(ServiceTypeValues, {
    errorMap: () => ({ message: 'Please select a valid service type' }),
  }),
  message: z
    .string()
    .min(10, 'Message must be at least 10 characters')
    .max(2000, 'Message must be at most 2000 characters'),
});

export type LeadInput = z.infer<typeof leadSchema>;

// ─── Project Schema ─────────────────────────────────────────────────────────

export const projectSchema = z.object({
  title: z
    .string()
    .min(1, 'Title is required')
    .max(200, 'Title must be at most 200 characters'),
  category: z.enum(ProjectCategoryValues, {
    errorMap: () => ({ message: 'Please select a valid project category' }),
  }),
  clientName: z
    .string()
    .min(1, 'Client name is required')
    .max(100, 'Client name must be at most 100 characters'),
  summary: z
    .string()
    .min(1, 'Summary is required')
    .max(5000, 'Summary must be at most 5000 characters'),
  outcome: z
    .string()
    .max(2000, 'Outcome must be at most 2000 characters')
    .optional()
    .or(z.literal('')),
  thumbnailUrl: z
    .string()
    .url('Please provide a valid URL')
    .optional()
    .or(z.literal('')),
  isPublished: z.boolean().default(false),
});

export type ProjectInput = z.infer<typeof projectSchema>;

// ─── Project Update Schema (all fields optional except id) ──────────────────

export const projectUpdateSchema = z.object({
  id: z.string().min(1, 'Project ID is required'),
  title: z
    .string()
    .min(1, 'Title is required')
    .max(200, 'Title must be at most 200 characters')
    .optional(),
  category: z.enum(ProjectCategoryValues).optional(),
  clientName: z
    .string()
    .min(1, 'Client name is required')
    .max(100, 'Client name must be at most 100 characters')
    .optional(),
  summary: z
    .string()
    .min(1, 'Summary is required')
    .max(5000, 'Summary must be at most 5000 characters')
    .optional(),
  outcome: z
    .string()
    .max(2000, 'Outcome must be at most 2000 characters')
    .optional()
    .or(z.literal('')),
  thumbnailUrl: z
    .string()
    .url('Please provide a valid URL')
    .optional()
    .or(z.literal('')),
  isPublished: z.boolean().optional(),
});

export type ProjectUpdateInput = z.infer<typeof projectUpdateSchema>;

// ─── Login Schema ───────────────────────────────────────────────────────────

export const loginSchema = z.object({
  email: z.string().email('Please provide a valid email address'),
  password: z.string().min(1, 'Password is required'),
});

export type LoginInput = z.infer<typeof loginSchema>;
