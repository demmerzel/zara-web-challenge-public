"use client";
//----------------------------------------------------
import { useCallback, useEffect, useRef, useState } from "react";
import SearchInput from "@/components/Common/SearchInput/SearchInput";
import { Product } from "@/types/product";
import { getProducts } from "@/lib/products";
import PhoneListItem from "@/components/Phone/PhoneListItem/PhoneListItem";
import LoadingSpinner from "@/components/Common/LoadingSpinner/LoadingSpinner";
import "./css/PhoneList.css"
//----------------------------------------------------
type Props = {
  initialProducts: Product[];
};

type FixedColorOption = {
  label: string;
  value: string;
  hex: string;
};

type FiltersProps = {
  productsCount: number;
  loading: boolean;
  isFilterOpen: boolean;
  selectedColor: string | null;
  appliedFiltersCount: number;
  onOpenFilters: () => void;
  onCloseFilters: () => void;
  onColorSelect: (colorValue: string) => void;
  onClearFilter: () => void;
  onSearch: (value: string) => void;
};

function PhoneListFilters({
  productsCount,
  loading,
  isFilterOpen,
  selectedColor,
  appliedFiltersCount,
  onOpenFilters,
  onCloseFilters,
  onColorSelect,
  onClearFilter,
  onSearch,
}: FiltersProps) {
  return (
    <div className="filters-container" aria-live="polite" aria-busy={loading}>
      <SearchInput onSearch={onSearch} />
      {!isFilterOpen ? (
        <div className="flex items-center justify-between py-4 text-xs md:text-sm uppercase " role="status">
          <p>{productsCount} results</p>

          <div className="flex items-center gap-2 md:hidden">
            <button
              type="button"
              onClick={onOpenFilters}
              className="uppercase"
              aria-label="Abrir filtros"
            >
              {appliedFiltersCount > 0 ? `Filtrar (${appliedFiltersCount})` : "Filtrar"}
            </button>

            {appliedFiltersCount > 0 && (
              <button
                type="button"
                onClick={onClearFilter}
                aria-label="Limpiar filtro"
                className="text-base leading-none"
              >
                ×
              </button>
            )}
          </div>
        </div>
      ) : (
        <div className="py-4 md:hidden">
          <div className="flex items-center justify-end gap-4">
            <div className="flex items-center gap-3">
              {COLOR_FILTERS.map((color) => {
                const isSelected = selectedColor === color.value;

                return (
                  <button
                    key={color.value}
                    type="button"
                    onClick={() => onColorSelect(color.value)}
                    aria-label={color.label}
                    aria-pressed={isSelected}
                    title={color.label}
                    className={`flex h-4 w-4 items-center justify-center border ${isSelected ? "border-black" : "border-gray-300"}`}
                  >
                    <span
                      className="block h-3 w-3"
                      style={{ backgroundColor: color.hex }}
                    />
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={onCloseFilters}
              className="uppercase text-xs text-gray-700"
              aria-label="Cerrar filtros"
            >
              Cerrar
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

//----------------------------------------------------
const COLOR_FILTERS: FixedColorOption[] = [
  {
    label: "Negro Titanium",
    value: "Negro Titanium",
    hex: "#7b7b7b",
  },
  {
    label: "Violeta Titanium",
    value: "Violeta Titanium",
    hex: "#6f7083",
  },
  {
    label: "Gris Titanium",
    value: "Gris Titanium",
    hex: "#b7b1a9",
  },
  {
    label: "Amarillo Titanium",
    value: "Amarillo Titanium",
    hex: "#e6d7a8",
  },
];
//----------------------------------------------------
export default function PhoneList({ initialProducts }: Props) {
  const [allProducts, setAllProducts] = useState<Product[]>(initialProducts);
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [loading, setLoading] = useState(false);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [selectedColor, setSelectedColor] = useState<string | null>(null);
  const lastQueryRef = useRef<string>("");
  const handleSearch = useCallback(async (value: string) => {
    const normalizedValue = value.trim();

    if (lastQueryRef.current === normalizedValue) return;
    lastQueryRef.current = normalizedValue;

    try {
      setLoading(true);

      const data = await getProducts(normalizedValue || undefined);
      const result = normalizedValue ? data : data.slice(0, 20);
      setAllProducts(result);
    } catch (error) {
      console.error("Search error", error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!selectedColor) {
      setProducts(allProducts);
      return;
    }

    const filtered = allProducts.filter(() => {
      return true;
    });

    setProducts(filtered);
  }, [allProducts, selectedColor]);

  const appliedFiltersCount = selectedColor ? 1 : 0;

  const handleOpenFilters = () => {
    setIsFilterOpen(true);
  };

  const handleCloseFilters = () => {
    setIsFilterOpen(false);
  };

  const handleSelectColor = (colorValue: string) => {
    setSelectedColor(colorValue);
    setIsFilterOpen(false);
  };

  const handleClearFilter = () => {
    setSelectedColor(null);
    setIsFilterOpen(false);
  };

  useEffect(() => {
    if (loading) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [loading]);

  return (
    <section className="phoneList-container">
      {/* Filtros */}
      <PhoneListFilters
        productsCount={products.length}
        loading={loading}
        isFilterOpen={isFilterOpen}
        selectedColor={selectedColor}
        appliedFiltersCount={appliedFiltersCount}
        onOpenFilters={handleOpenFilters}
        onCloseFilters={handleCloseFilters}
        onColorSelect={handleSelectColor}
        onClearFilter={handleClearFilter}
        onSearch={handleSearch}
      />

      {/* Listado */}
      <div className="grid">
        {products.map((product) => (
          <PhoneListItem key={product.id} product={product} />
        ))}
      </div>

      {loading &&
        <LoadingSpinner />
      }
      {/* <div className="h-[135px]" /> */}
    </section>
  );
}