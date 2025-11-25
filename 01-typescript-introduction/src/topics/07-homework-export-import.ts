import type { Product } from "./06-homework-destructuring";
import { taxCalculation } from "./06-homework-destructuring";

const shoppingCart: Product[] = [
  {
    description: 'IPhone 16',
    price: 499
  },
  {
    description: 'IPad 11',
    price: 699
  }
];

const [ total, taxTotal ] = taxCalculation({
  products: shoppingCart,
  tax: 0.15
});

console.log('F07Total: ', total);
console.log('Tac total: ', taxTotal);

export {};
