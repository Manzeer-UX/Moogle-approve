import type { IconType } from "react-icons";
import {
  PiArrowDown,
  PiArrowRight,
  PiArrowUp,
  PiArrowUpRight,
  PiBank,
  PiCaretDown,
  PiCheckBold,
  PiClock,
  PiCloud,
  PiCode,
  PiCrane,
  PiCube,
  PiCreditCard,
  PiDatabase,
  PiFactory,
  PiFirstAid,
  PiFlask,
  PiFlowArrow,
  PiGraduationCap,
  PiHexagon,
  PiHouse,
  PiLightbulb,
  PiList,
  PiMagnifyingGlass,
  PiLockOpen,
  PiPlus,
  PiRobot,
  PiRocketLaunch,
  PiShield,
  PiShieldCheck,
  PiSquaresFour,
  PiStack,
  PiTrendUp,
  PiTruck,
  PiUmbrella,
  PiX,
} from "react-icons/pi";

/** Site icons: the Phosphor set from react-icons (regular weight; bold for the check mark). */
const ICONS = {
  bulb: PiLightbulb,
  rocket: PiRocketLaunch,
  database: PiDatabase,
  databaseHalf: PiStack,
  shield: PiShield,
  shieldCheck: PiShieldCheck,
  trend: PiTrendUp,
  hexagon: PiHexagon,
  robot: PiRobot,
  flow: PiFlowArrow,
  cloud: PiCloud,
  flask: PiFlask,
  check: PiCheckBold,
  blocks: PiSquaresFour,
  clock: PiClock,
  unlock: PiLockOpen,
  code: PiCode,
  cube: PiCube,
  search: PiMagnifyingGlass,
  // industries
  medical: PiFirstAid,
  truck: PiTruck,
  card: PiCreditCard,
  gradCap: PiGraduationCap,
  house: PiHouse,
  factory: PiFactory,
  insurance: PiUmbrella,
  crane: PiCrane,
  columns: PiBank,
  // interface
  chevron: PiCaretDown,
  arrowRight: PiArrowRight,
  arrowUpRight: PiArrowUpRight,
  arrowUp: PiArrowUp,
  arrowDown: PiArrowDown,
  plus: PiPlus,
  menu: PiList,
  close: PiX,
} satisfies Record<string, IconType>;

export type IconName = keyof typeof ICONS;

/**
 * A decorative icon. `className` sizes it (`.ico` by default); `.ri` paints it as a filled glyph,
 * overriding the stroke paint that `.ico` rules across the route styles still set for the
 * stroke-drawn icons inside the static page content.
 */
export function Icon({ name, className = "ico" }: { name: IconName; className?: string }) {
  const Glyph = ICONS[name];
  return <Glyph className={`${className} ri`} aria-hidden="true" focusable="false" />;
}
