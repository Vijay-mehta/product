export interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
  rating: {
    rate: number;
    count: number;
  };
}

export interface ProductsResponse {
  products: Product[];
  total: number;
  skip: number;
  limit: number;
}

export type SortOption = "title" | "price" | "rating" | "category";
export type SortOrder = "asc" | "desc";

export interface FilterState {
  category: string;
  minPrice: number | null;
  maxPrice: number | null;
  minRating: number | null;
}

export interface PaginationState {
  page: number;
  limit: number;
  total: number;
}
