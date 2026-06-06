"use client";

import RecommendedProductsSlider from "../ui/RecommendedProductsSlider";

interface Props {
  productId: number;
  categoryId: number;
}

export default function ProductRecommendations({
  productId,
  categoryId,
}: Props) {
  return (
    <RecommendedProductsSlider
      currentProductId={productId}
      categoryId={categoryId}
      excludeProductIds={[]}
    />
  );
}
