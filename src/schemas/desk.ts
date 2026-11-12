import { z } from 'zod';

export const tabletopMaterialEnum = z.enum([
  'OAK_NATURAL',
  'WALNUT_DARK',
  'ASH_LIGHT',
  'LAMINATE_MATTE_BLACK',
  'LAMINATE_WARM_WHITE',
]);

export const legMaterialEnum = z.enum([
  'STEEL_BLACK',
  'STEEL_WHITE',
  'BRUSHED_CHROME',
]);

export const legStyleEnum = z.enum([
  'SQUARE_FOUR_LEG',
  'ROUND_FOUR_LEG',
  'DUAL_MOTOR_STANDING',
]);

export const deskConfigSchema = z.object({
  width: z.number().min(100).max(220),
  depth: z.number().min(60).max(100),
  height: z.number().min(65).max(125),
  tabletopMaterial: tabletopMaterialEnum.default('OAK_NATURAL'),
  legMaterial: legMaterialEnum.default('STEEL_BLACK'),
  legStyle: legStyleEnum.default('SQUARE_FOUR_LEG'),
  cableManagement: z.boolean().default(false),
  wirelessCharger: z.boolean().default(false),
  ledColor: z.string().default('OFF'),
  showWorkstation: z.boolean().default(false),
  showMonitor: z.boolean().default(false),
  showChair: z.boolean().default(false),
  envPreset: z.enum(['city', 'apartment', 'night']).default('city'),
});

export type DeskConfig = z.infer<typeof deskConfigSchema>;