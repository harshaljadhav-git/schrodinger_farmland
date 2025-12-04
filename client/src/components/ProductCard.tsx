import { Link } from "wouter";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  pricePerUnit?: string;
  farmName: string;
  imageUrl: string;
  shippingInfo: string;
  available?: boolean;
}

interface ProductCardProps {
  product: Product;
  onAddToCart?: (product: Product) => void;
  linkToDetails?: boolean;
}

export default function ProductCard({ product, onAddToCart, linkToDetails = true }: ProductCardProps) {
  const content = (
    <Card className="overflow-hidden flex flex-col h-full hover:shadow-md transition-shadow" data-testid={`card-product-${product.id}`}>
      <img
        src={product.imageUrl}
        alt={product.name}
        className="h-36 w-full object-cover"
        data-testid={`img-product-${product.id}`}
      />
      <div className="p-4 flex flex-col flex-1">
        <h3 className="font-semibold text-sm mb-1" data-testid={`text-product-name-${product.id}`}>
          {product.name}
        </h3>
        <p className="text-xs text-muted-foreground mb-2" data-testid={`text-product-description-${product.id}`}>
          {product.description} • {product.farmName}
        </p>
        <div className="mt-auto flex items-center justify-between gap-2">
          <div>
            <p className="font-semibold text-sm" data-testid={`text-product-price-${product.id}`}>
              {product.price.toFixed(2).replace(".", ",")} €
            </p>
            <p className="text-[11px] text-muted-foreground" data-testid={`text-product-shipping-${product.id}`}>
              {product.pricePerUnit ? `${product.pricePerUnit} • ` : ""}{product.shippingInfo}
            </p>
          </div>
          {linkToDetails ? (
            <Badge variant="secondary" className="text-[11px] bg-primary/10 text-primary border-0">
              Details ansehen
            </Badge>
          ) : (
            <Button
              size="sm"
              className="rounded-full text-xs"
              onClick={(e) => {
                e.preventDefault();
                onAddToCart?.(product);
              }}
              data-testid={`button-add-to-cart-${product.id}`}
            >
              In den Warenkorb
            </Button>
          )}
        </div>
      </div>
    </Card>
  );

  if (linkToDetails) {
    return (
      <Link href={`/produkt/${product.id}`} className="block">
        {content}
      </Link>
    );
  }

  return content;
}
