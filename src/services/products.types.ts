export interface ProductsType {
  limit: number;
  products: ProductType[];
  skip: number;
  total: number;
}
export interface ProductType {
  availabilityStatus: string;
  brand: string;
  category: string;
  description: string;
  dimensions: DimensionsType;
  discountPercentage: number;
  id: number;
  images: string[];
  price: number;
  rating: number;
  thumbnail: string;
  title: string;
  meta: MetaType;
  warrantyInformation: string;
  sku: string;
  tags: string[];
  stock: number;
  shippingInformation: string;
  returnPolicy: string;
  weight: number;
  reviews: ReviewsType[];
}
export interface DimensionsType {
  depth: number;
  height: number;
  width: number;
}

export interface MetaType {
  barcode: string;
  createdAt: string;
  qrCode: string;
  updatedAt: string;
}
export interface ReviewsType {
  rating: number;
  comment: string;
  date: string;
  reviewerName: string;
  reviewerEmail: string;
}
export interface CartItemType extends ProductType {
  quantity: number;
}
