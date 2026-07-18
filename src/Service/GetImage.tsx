const images = import.meta.glob('../assets/**/*.{jpg,png,jpeg}', {
    eager: true,
    import: 'default',
  });
  
  export function getImage(filename: string): string {
    const match = Object.entries(images).find(([path]) => path.endsWith(filename));
    return match ? (match[1] as string) : '';
  }