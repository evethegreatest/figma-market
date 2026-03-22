// app/data/products.ts
export type Product = {
    id: string;
    title: string;
    author: string;
    price: number;
    description: string;
  };
  
  export const products: Product[] = [
    {
      id: "1",
      title: "Minimal Dashboard Kit",
      author: "Alice",
      price: 12,
      description: "A clean dashboard UI kit with components, charts, and layouts.",
    },
    {
      id: "2",
      title: "E-commerce UI Pack",
      author: "Bob",
      price: 18,
      description: "Storefront components, product cards, checkout screens, and more.",
    },
    {
      id: "3",
      title: "Social App Templates",
      author: "Carol",
      price: 9,
      description: "Feed, profile, chat, and onboarding screens for social apps.",
    },
    {
      id: "4",
      title: "Landing Page Bundle",
      author: "Dave",
      price: 15,
      description: "High-converting landing page sections with modern typography.",
    },
    {
      id: "5",
      title: "Icon Set - 200+ icons",
      author: "Emma",
      price: 6,
      description: "A consistent icon pack with 200+ icons in multiple styles.",
    },
    {
      id: "6",
      title: "Mobile App Components",
      author: "Frank",
      price: 20,
      description: "Reusable mobile UI components built with auto-layout.",
    },
  ];
  