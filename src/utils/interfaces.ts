export interface Product {
  name: string;
  price: number;
  brand: string;
  color: string;
}
export interface ProductNewFeature extends Product {
  speed: "fast" | "medium" | "slow";
}
export interface ICard {
  title: string;
  description: string;
  image: string;
  link: string;
}
