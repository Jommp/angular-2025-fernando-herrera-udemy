// const phone: Product = {
//   description: 'IPhone 11',
//   price: 200
// }

// const tablet: Product = {
//   description: 'IPad',
//   price: 400
// }

// const shoppingCart = [phone, tablet];
// const tax = 0.15;

// const [ total, taxTotal ] = taxCalculation({
//   products: shoppingCart,
//   tax
// });

// console.log('Total: ', total);
// console.log('Tax: ', taxTotal);

export interface Product {
  description: string;
  price: number;
}

interface TaxCalculationOptions {
  products: Product[];
  tax: number;
}

export function taxCalculation( options: TaxCalculationOptions ): [number, number] {
  const { products, tax } = options;

  let total = 0;

  products.forEach(({ price }) => {
    total =+ price;
  });

  return [
    total,
    total * tax
  ];
}
