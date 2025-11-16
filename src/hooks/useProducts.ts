import { useState, useEffect, useMemo } from "react";
import { Product, SortOption, SortOrder, FilterState } from "../types/product";
import { apiClient } from "../lib/api";
import { useDebounce } from "./useDebounce";

export function useProducts() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState<SortOption>("title");
  const [sortOrder, setSortOrder] = useState<SortOrder>("asc");
  const [filters, setFilters] = useState<FilterState>({
    category: "",
    minPrice: null,
    maxPrice: null,
    minRating: null,
  });

  const debouncedSearchTerm = useDebounce(searchTerm, 300);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await apiClient.getAllProducts();
        setProducts(data);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Failed to fetch products"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const filteredAndSortedProducts = useMemo(() => {
    let filtered = products.filter((product) => {
      const matchesSearch =
        product.title
          .toLowerCase()
          .includes(debouncedSearchTerm.toLowerCase()) ||
        product.description
          .toLowerCase()
          .includes(debouncedSearchTerm.toLowerCase());

      const matchesCategory =
        !filters.category || product.category === filters.category;
      const matchesPrice =
        (!filters.minPrice || product.price >= filters.minPrice) &&
        (!filters.maxPrice || product.price <= filters.maxPrice);
      const matchesRating =
        !filters.minRating || product.rating.rate >= filters.minRating;

      return matchesSearch && matchesCategory && matchesPrice && matchesRating;
    });

    filtered.sort((a, b) => {
      let aValue: any, bValue: any;

      switch (sortBy) {
        case "title":
          aValue = a.title;
          bValue = b.title;
          break;
        case "price":
          aValue = a.price;
          bValue = b.price;
          break;
        case "rating":
          aValue = a.rating.rate;
          bValue = b.rating.rate;
          break;
        case "category":
          aValue = a.category;
          bValue = b.category;
          break;
        default:
          return 0;
      }

      if (typeof aValue === "string") {
        return sortOrder === "asc"
          ? aValue.localeCompare(bValue)
          : bValue.localeCompare(aValue);
      } else {
        return sortOrder === "asc" ? aValue - bValue : bValue - aValue;
      }
    });

    return filtered;
  }, [products, debouncedSearchTerm, filters, sortBy, sortOrder]);

  const categories = useMemo(() => {
    const uniqueCategories = Array.from(
      new Set(products.map((p) => p.category))
    );
    return uniqueCategories.sort();
  }, [products]);

  return {
    products: filteredAndSortedProducts,
    loading,
    error,
    searchTerm,
    setSearchTerm,
    sortBy,
    setSortBy,
    sortOrder,
    setSortOrder,
    filters,
    setFilters,
    categories,
    totalProducts: filteredAndSortedProducts.length,
  };
}
