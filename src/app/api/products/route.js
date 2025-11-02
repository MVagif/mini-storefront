export async function GET() {
  const products = [
    { id: "p1", name: "Ultrabook 13”", price: 1199, category: "Electronics", stock: 5 },
    { id: "p2", name: "Headphones", price: 249, category: "Electronics", stock: 8 },
    { id: "p3", name: "Phone 12 Pro", price: 899, category: "Electronics", stock: 6 },
    { id: "p4", name: "Standing Desk", price: 399, category: "Furniture", stock: 4 },
    { id: "p5", name: "Ergo Chair", price: 179, category: "Furniture", stock: 7 },
    { id: "p6", name: "Ceramic Mug", price: 18, category: "Home", stock: 20 },
    { id: "p7", name: "Throw Blanket", price: 39, category: "Home", stock: 12 },
    { id: "p8", name: "Running Shoes", price: 129, category: "Apparel", stock: 10 },
    { id: "p9", name: "Hoodie", price: 69, category: "Apparel", stock: 15 },
    { id: "p10", name: "4K Monitor", price: 329, category: "Electronics", stock: 9 },
    { id: "p11", name: "Desk Lamp", price: 49, category: "Home", stock: 13 },
    { id: "p12", name: "Bookshelf", price: 119, category: "Furniture", stock: 5 },
  ];

  return Response.json(products);
}
