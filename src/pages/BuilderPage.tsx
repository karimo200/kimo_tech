import React from 'react';
import { BuilderSelection, Product, ProductCategory } from '../types';
import { CustomRigBuilder } from '../components/CustomRigBuilder';

interface BuilderPageProps {
  builderSelection: BuilderSelection;
  onSelectPart: (category: ProductCategory, productId: string) => void;
  onApplyPreset: (selection: BuilderSelection) => void;
  onOpenProduct: (product: Product) => void;
  onAddKitToCart: (products: Product[]) => void;
  onBuyKitFast: (products: Product[]) => void;
}

export const BuilderPage: React.FC<BuilderPageProps> = ({
  builderSelection,
  onSelectPart,
  onApplyPreset,
  onOpenProduct,
  onAddKitToCart,
  onBuyKitFast,
}) => {
  return (
    <div className="bg-white">
      <CustomRigBuilder
        selection={builderSelection}
        onSelectPart={onSelectPart}
        onApplyPreset={onApplyPreset}
        onOpenProduct={onOpenProduct}
        onAddKitToCart={onAddKitToCart}
        onBuyKitFast={onBuyKitFast}
      />
    </div>
  );
};
