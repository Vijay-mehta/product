import { Product, ProductsResponse } from "../types/product";

const API_BASE_URL = "https://fakestoreapi.com";

class ApiClient {
  private cache = new Map<string, { data: any; timestamp: number }>();
  private cacheTimeout = 5 * 60 * 1000;
  private abortControllers = new Map<string, AbortController>();

  private async fetchWithCache<T>(
    url: string,
    options?: RequestInit
  ): Promise<T> {
    const cacheKey = url;
    const now = Date.now();

    if (this.cache.has(cacheKey)) {
      const cached = this.cache.get(cacheKey)!;
      if (now - cached.timestamp < this.cacheTimeout) {
        return cached.data as T;
      }
      this.cache.delete(cacheKey);
    }

    if (this.abortControllers.has(cacheKey)) {
      this.abortControllers.get(cacheKey)?.abort();
      this.abortControllers.delete(cacheKey);
    }

    const abortController = new AbortController();
    this.abortControllers.set(cacheKey, abortController);

    try {
      const response = await fetch(url, {
        ...options,
        signal: abortController.signal,
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();

      this.cache.set(cacheKey, {
        data,
        timestamp: now,
      });

      return data as T;
    } catch (error: any) {
      if (error.name !== "AbortError") {
        console.error("API request failed:", error);
        throw error;
      }
      return [] as T;
    } finally {
      this.abortControllers.delete(cacheKey);
    }
  }

  async getAllProducts(): Promise<Product[]> {
    return this.fetchWithCache<Product[]>(`${API_BASE_URL}/products`);
  }

  async getProduct(id: number): Promise<Product> {
    return this.fetchWithCache<Product>(`${API_BASE_URL}/products/${id}`);
  }

  async getCategories(): Promise<string[]> {
    return this.fetchWithCache<string[]>(`${API_BASE_URL}/products/categories`);
  }

  async getProductsByCategory(category: string): Promise<Product[]> {
    return this.fetchWithCache<Product[]>(
      `${API_BASE_URL}/products/category/${category}`
    );
  }
}

export const apiClient = new ApiClient();
