import { DeskConfig } from '@/schemas/desk';

const BASE_DESK_FEE = 15000;

const MATERIAL_SURFACE_RATES: Record<DeskConfig['tabletopMaterial'], number> = {
  OAK_NATURAL: 18000,
  WALNUT_DARK: 24000,
  ASH_LIGHT: 16000,
  LAMINATE_MATTE_BLACK: 8500,
  LAMINATE_WARM_WHITE: 8500,
};

const LEG_STYLE_RATES: Record<DeskConfig['legStyle'], number> = {
  SQUARE_FOUR_LEG: 8000,
  ROUND_FOUR_LEG: 10000,
  DUAL_MOTOR_STANDING: 28000,
};

const LEG_FINISH_SURCHARGE: Record<DeskConfig['legMaterial'], number> = {
  STEEL_BLACK: 0,
  STEEL_WHITE: 1500,
  BRUSHED_CHROME: 4500,
};

export function calculateDeskPrice(config: DeskConfig) {
  const areaSquareMeters = (config.width * config.depth) / 10000;
  const tabletopRate = MATERIAL_SURFACE_RATES[config.tabletopMaterial];
  const tabletopCost = Math.round(areaSquareMeters * tabletopRate);

  const frameCost =
    LEG_STYLE_RATES[config.legStyle] + LEG_FINISH_SURCHARGE[config.legMaterial];

  let addonsCost = 0;
  if (config.cableManagement) addonsCost += 3500;
  if (config.wirelessCharger) addonsCost += 4500;

  const totalCents = BASE_DESK_FEE + tabletopCost + frameCost + addonsCost;

  return {
    totalCents,
    formattedTotal: (totalCents / 100).toLocaleString('en-US', {
      style: 'currency',
      currency: 'USD',
    }),
  };
}