export interface Uniforms {
  [uniform: string]: { value: unknown };
}

export interface DitherMaterialProps {
  color?: string;
  pixelScale?: number;
}

export type Page = "home" | "shop" | "science" | "story" | "team";

export interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  color: string;
  tag?: string;
  shape?: "standard" | "tall" | "wide";
}

export interface CartItem extends Product {
  cartId: string;
}
