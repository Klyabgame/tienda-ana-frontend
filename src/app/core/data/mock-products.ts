import { Category, Product } from '../models/product.model';

export const MOCK_CATEGORIES: readonly Category[] = [
  { id: 'cat-colonias', slug: 'colonias', name: 'Colonias' },
  { id: 'cat-cremas', slug: 'cremas', name: 'Cremas' },
  { id: 'cat-ropa', slug: 'ropa', name: 'Ropa' },
];

function categoryBySlug(slug: string): Category {
  const category = MOCK_CATEGORIES.find((item) => item.slug === slug);
  if (!category) {
    throw new Error(`Categoría desconocida: ${slug}`);
  }
  return category;
}

function productImages(slug: string): string[] {
  return [`/images/products/${slug}-1.svg`, `/images/products/${slug}-2.svg`];
}

type ProductSeed = Omit<Product, 'stock'>;

function withStock(product: ProductSeed): Product {
  const stock = product.variants.reduce((total, variant) => total + variant.stock, 0);
  return { ...product, stock };
}

export const MOCK_PRODUCTS: readonly Product[] = [
  withStock({
    id: 'prod-rosa-nocturna',
    slug: 'rosa-nocturna',
    name: 'Rosa Nocturna',
    description:
      'Eau de parfum floral con notas de rosa damascena, peonía y un fondo de almizcle suave. Una fragancia elegante y envolvente para el día a día.',
    price: 89,
    category: categoryBySlug('colonias'),
    images: productImages('rosa-nocturna'),
    variants: [
      { id: 'rosa-nocturna-50', kind: 'volume', label: '50 ml', stock: 8 },
      { id: 'rosa-nocturna-100', kind: 'volume', label: '100 ml', stock: 4, priceDelta: 40 },
    ],
    featured: true,
    createdAt: '2026-01-10',
  }),
  withStock({
    id: 'prod-brisa-de-verano',
    slug: 'brisa-de-verano',
    name: 'Brisa de Verano',
    description:
      'Colonia fresca y cítrica con bergamota, coco y flores blancas. Ligera, ideal para los días cálidos.',
    price: 75,
    category: categoryBySlug('colonias'),
    images: productImages('brisa-de-verano'),
    variants: [
      { id: 'brisa-de-verano-50', kind: 'volume', label: '50 ml', stock: 12 },
      { id: 'brisa-de-verano-100', kind: 'volume', label: '100 ml', stock: 6, priceDelta: 30 },
    ],
    featured: false,
    createdAt: '2026-02-02',
  }),
  withStock({
    id: 'prod-vainilla-dorada',
    slug: 'vainilla-dorada',
    name: 'Vainilla Dorada',
    description:
      'Fragancia cálida de vainilla, ámbar y sándalo. Dulce sin ser empalagosa, perfecta para las noches.',
    price: 95,
    category: categoryBySlug('colonias'),
    images: productImages('vainilla-dorada'),
    variants: [{ id: 'vainilla-dorada-100', kind: 'volume', label: '100 ml', stock: 5 }],
    featured: true,
    createdAt: '2026-03-15',
  }),
  withStock({
    id: 'prod-ambar-de-otono',
    slug: 'ambar-de-otono',
    name: 'Ámbar de Otoño',
    description:
      'Eau de parfum amaderado con ámbar, canela y pimienta rosa. Una edición especial que vuelve pronto.',
    price: 85,
    category: categoryBySlug('colonias'),
    images: productImages('ambar-de-otono'),
    variants: [
      { id: 'ambar-de-otono-50', kind: 'volume', label: '50 ml', stock: 0 },
      { id: 'ambar-de-otono-100', kind: 'volume', label: '100 ml', stock: 0 },
    ],
    featured: false,
    createdAt: '2026-01-20',
  }),
  withStock({
    id: 'prod-crema-hidratante-de-aloe',
    slug: 'crema-hidratante-de-aloe',
    name: 'Crema Hidratante de Aloe',
    description:
      'Crema ligera con aloe vera y manteca de karité que hidrata en profundidad sin sensación grasosa.',
    price: 45,
    category: categoryBySlug('cremas'),
    images: productImages('crema-hidratante-de-aloe'),
    variants: [
      { id: 'aloe-120', kind: 'volume', label: '120 ml', stock: 10 },
      { id: 'aloe-250', kind: 'volume', label: '250 ml', stock: 5, priceDelta: 30 },
    ],
    featured: true,
    createdAt: '2026-01-05',
  }),
  withStock({
    id: 'prod-crema-corporal-karite',
    slug: 'crema-corporal-karite',
    name: 'Crema Corporal Karité',
    description:
      'Nutrición intensa para la piel seca con manteca de karité pura y un delicado aroma a almendras.',
    price: 55,
    category: categoryBySlug('cremas'),
    images: productImages('crema-corporal-karite'),
    variants: [{ id: 'karite-200', kind: 'volume', label: '200 ml', stock: 7 }],
    featured: false,
    createdAt: '2026-02-12',
  }),
  withStock({
    id: 'prod-crema-facial-vitamina-c',
    slug: 'crema-facial-vitamina-c',
    name: 'Crema Facial Vitamina C',
    description:
      'Crema facial iluminadora con vitamina C y ácido hialurónico. Ayuda a unificar el tono y suavizar la piel.',
    price: 69,
    category: categoryBySlug('cremas'),
    images: productImages('crema-facial-vitamina-c'),
    variants: [{ id: 'vitamina-c-50', kind: 'volume', label: '50 ml', stock: 6 }],
    featured: true,
    createdAt: '2026-03-01',
  }),
  withStock({
    id: 'prod-crema-de-manos-lavanda',
    slug: 'crema-de-manos-lavanda',
    name: 'Crema de Manos Lavanda',
    description:
      'Crema de rápida absorción con lavanda y glicerina para manos suaves y perfumadas durante todo el día.',
    price: 29,
    category: categoryBySlug('cremas'),
    images: productImages('crema-de-manos-lavanda'),
    variants: [{ id: 'lavanda-75', kind: 'volume', label: '75 ml', stock: 15 }],
    featured: false,
    createdAt: '2026-02-20',
  }),
  withStock({
    id: 'prod-vestido-floral-midi',
    slug: 'vestido-floral-midi',
    name: 'Vestido Floral Midi',
    description:
      'Vestido midi de manga corta con estampado floral y cintura ceñida. Tejido fresco y liviano, ideal para primavera.',
    price: 129,
    category: categoryBySlug('ropa'),
    images: productImages('vestido-floral-midi'),
    variants: [
      { id: 'vestido-s', kind: 'size', label: 'S', stock: 2 },
      { id: 'vestido-m', kind: 'size', label: 'M', stock: 3 },
      { id: 'vestido-l', kind: 'size', label: 'L', stock: 0 },
    ],
    featured: true,
    createdAt: '2026-03-10',
  }),
  withStock({
    id: 'prod-blusa-de-lino',
    slug: 'blusa-de-lino',
    name: 'Blusa de Lino',
    description:
      'Blusa de lino con escote redondo y mangas ligeras. Un básico versátil que combina con todo.',
    price: 79,
    category: categoryBySlug('ropa'),
    images: productImages('blusa-de-lino'),
    variants: [
      { id: 'blusa-s', kind: 'size', label: 'S', stock: 4 },
      { id: 'blusa-m', kind: 'size', label: 'M', stock: 5 },
      { id: 'blusa-l', kind: 'size', label: 'L', stock: 3 },
      { id: 'blusa-xl', kind: 'size', label: 'XL', stock: 0 },
    ],
    featured: false,
    createdAt: '2026-01-28',
  }),
  withStock({
    id: 'prod-falda-plisada',
    slug: 'falda-plisada',
    name: 'Falda Plisada',
    description:
      'Falda plisada de largo midi con pretina elástica. Cómoda y femenina, disponible en tonos neutros.',
    price: 99,
    category: categoryBySlug('ropa'),
    images: productImages('falda-plisada'),
    variants: [
      { id: 'falda-s', kind: 'size', label: 'S', stock: 3 },
      { id: 'falda-m', kind: 'size', label: 'M', stock: 2 },
    ],
    featured: false,
    createdAt: '2026-02-18',
  }),
  withStock({
    id: 'prod-cardigan-de-punto',
    slug: 'cardigan-de-punto',
    name: 'Cardigan de Punto',
    description:
      'Cardigan tejido a punto grueso con botones nacarados. Abrigador y suave, perfecto para las tardes frescas.',
    price: 119,
    category: categoryBySlug('ropa'),
    images: productImages('cardigan-de-punto'),
    variants: [
      { id: 'cardigan-arena', kind: 'color', label: 'Arena', stock: 3, colorHex: '#d8c3a5' },
      {
        id: 'cardigan-terracota',
        kind: 'color',
        label: 'Terracota',
        stock: 2,
        colorHex: '#c26a4a',
      },
      { id: 'cardigan-negro', kind: 'color', label: 'Negro', stock: 0, colorHex: '#2b2b2b' },
    ],
    featured: true,
    createdAt: '2026-03-20',
  }),
];
