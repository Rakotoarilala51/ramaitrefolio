import {
  TbBrandGolang,
  TbBrandJavascript,
  TbBrandNextjs,
  TbBrandNodejs,
  TbBrandPython,
  TbBrandReact,
  TbBrandTailwind,
  TbBrandTypescript,
} from "react-icons/tb";
import type { IconType } from "react-icons";

export const stack: Record<string, IconType> = {
  "Next.js": TbBrandNextjs,
  React: TbBrandReact,
  Tailwind: TbBrandTailwind,
  TypeScript: TbBrandTypescript,
  Go: TbBrandGolang,
  Python: TbBrandPython,
  JavaScript: TbBrandJavascript,
  "Node.js": TbBrandNodejs,
};