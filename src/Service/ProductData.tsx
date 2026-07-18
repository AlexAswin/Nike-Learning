
export function getProductById(category: string, id: number) {
    const dataFiles = import.meta.glob('../data/*.json', { eager: true, import: 'default' });
    const match = Object.entries(dataFiles).find(([path]) =>
      path.toLowerCase().includes(category.toLowerCase())
    );
    const products = match ? (match[1] as any[]) : [];
    return products.find((p) => p.id === id);
  }