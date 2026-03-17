"use client";
//----------------------------------------------------
import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import ColorOptionsLayer from "@/components/Phone/PhoneDetailView/ColorOptionsLayer/ColorOptionsLayer";
import StorageOptionsLayer from "@/components/Phone/PhoneDetailView/StorageOptionsLayer/StorageOptionsLayer";
import SpecificationsLayer from "@/components/Phone/PhoneDetailView/SpecificationsLayer/SpecificationsLayer";
import SimilarProductsLayer from "../SimilarProductsLayer/SimilarProductsLayer";
import AnimatedPrice from "@/components/Common/AnimatedPrice/AnimatedPrice";
import { useCart } from "@/context/CartContext";
import Image from "next/image";
import {
  ProductDetail,
  StorageOption,
  ColorOption,
} from "@/types/product";
import "./css/PhoneDetailView.css";
//----------------------------------------------------
type Props = {
  product: ProductDetail;
};
//----------------------------------------------------
export default function PhoneDetailView({ product }: Props) {
  const router = useRouter();
  const { addItem } = useCart();
  const [selectedStorage, setSelectedStorage] = useState<StorageOption | null>(null);
  const [selectedColor, setSelectedColor] = useState<ColorOption | null>(null);
  const [hoveredColor, setHoveredColor] = useState<ColorOption | null>(null);
  const defaultPrice = useMemo(() => {
    if (!product.storageOptions?.length) return product.basePrice;
    return Math.min(...product.storageOptions.map((option) => option.price));
  }, [product.basePrice, product.storageOptions]);
  const displayedPrice = useMemo(() => {
    return selectedStorage?.price ?? defaultPrice;
  }, [selectedStorage, defaultPrice]);
  const displayedImage =
    selectedColor?.imageUrl ||
    product.imageUrl ||
    product.colorOptions?.[0]?.imageUrl ||
    "";
  const [visibleImage, setVisibleImage] = useState(displayedImage);
  const [fadingImage, setFadingImage] = useState<string | null>(null);
  const imageTransitionTimeoutRef = useRef<number | null>(null);

  const safeImage =
    visibleImage ||
    product.imageUrl ||
    product.colorOptions?.[0]?.imageUrl ||
    "/images/placeholder.png";
  const isAddToCartDisabled = !selectedStorage || !selectedColor;

  useEffect(() => {
    return () => {
      if (imageTransitionTimeoutRef.current) {
        window.clearTimeout(imageTransitionTimeoutRef.current);
      }
    };
  }, []);

  function transitionImage(nextImage: string) {
    if (!nextImage || nextImage === visibleImage) return;

    if (imageTransitionTimeoutRef.current) {
      window.clearTimeout(imageTransitionTimeoutRef.current);
    }

    setFadingImage(visibleImage);
    setVisibleImage(nextImage);
    imageTransitionTimeoutRef.current = window.setTimeout(() => {
      setFadingImage(null);
      imageTransitionTimeoutRef.current = null;
    }, 450);
  }

  function handleSelectColor(option: ColorOption) {
    setSelectedColor(option);
    transitionImage(
      option.imageUrl || product.imageUrl || product.colorOptions?.[0]?.imageUrl || ""
    );
  }

  function handleAddToCart() {
    if (!selectedStorage || !selectedColor) return;

    addItem({
      productId: product.id,
      brand: product.brand,
      name: product.name,
      storage: selectedStorage.capacity,
      color: selectedColor.name,
      imageUrl: selectedColor.imageUrl,
      price: displayedPrice,
      quantity: 1,
    });

    router.push("/Cart");
  }

  return (
    <section className="phoneDetailView-container">
      <div className="productGrid">
        <div className="image">
          {fadingImage ? (
            <Image
              src={fadingImage}
              alt={`${product.name} anterior`}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-contain phoneImageLayer phoneImageFadeOut"
            />
          ) : null}

          {safeImage ? (
            <Image
              src={safeImage}
              alt={product.name}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              priority
              className={`object-contain phoneImageLayer ${fadingImage ? "phoneImageFadeIn" : "phoneImageStatic"
                }`}
            />
          ) : (
            <div className="phoneImageLayer flex h-full w-full items-center justify-center bg-gray-100 text-xs text-gray-500">
              Imagen no disponible
            </div>
          )
          }
        </div>
        <div className="data-wrapper">
          <div>
            <h1 className="name">{product.name}</h1>
            <AnimatedPrice
              value={displayedPrice}
              prefix={selectedStorage ? undefined : "From"}
            />
          </div>

          <StorageOptionsLayer
            options={product.storageOptions}
            selectedOption={selectedStorage}
            onSelect={setSelectedStorage}
          />

          <ColorOptionsLayer
            options={product.colorOptions}
            selectedColor={selectedColor}
            hoveredColor={hoveredColor}
            onHover={setHoveredColor}
            onSelect={handleSelectColor}
          />

          <button
            type="button"
            onClick={handleAddToCart}
            disabled={isAddToCartDisabled}
            className="addButton"
          >
            Añadir
          </button>
        </div>
      </div>

      {product.specs && <SpecificationsLayer product={product} />}
      {product.similarProducts && (
        <SimilarProductsLayer options={product.similarProducts} />
      )}
    </section>
  );
}
