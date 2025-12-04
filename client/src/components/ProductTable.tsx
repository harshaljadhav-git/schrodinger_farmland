import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

export interface DashboardProduct {
  id: string;
  name: string;
  details: string;
  price: string;
  availability: string;
  status: "active" | "paused";
}

interface ProductTableProps {
  products: DashboardProduct[];
  onAddProduct?: () => void;
  onEditProduct?: (productId: string) => void;
  onReactivateProduct?: (productId: string) => void;
}

export default function ProductTable({
  products,
  onAddProduct,
  onEditProduct,
  onReactivateProduct,
}: ProductTableProps) {
  return (
    <Card className="p-4 md:p-5" data-testid="card-products-table">
      <div className="flex items-center justify-between gap-4 mb-3">
        <h2 className="font-semibold" data-testid="text-products-title">Deine Produkte</h2>
        <Button
          size="sm"
          className="rounded-full text-xs"
          onClick={onAddProduct}
          data-testid="button-add-product"
        >
          Neues Produkt anlegen
        </Button>
      </div>
      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="text-xs">Produkt</TableHead>
              <TableHead className="text-xs">Preis</TableHead>
              <TableHead className="text-xs">Verfügbarkeit</TableHead>
              <TableHead className="text-xs">Status</TableHead>
              <TableHead className="text-xs text-right">Aktion</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {products.map((product) => (
              <TableRow key={product.id} data-testid={`row-product-${product.id}`}>
                <TableCell>
                  <p className="font-medium text-sm">{product.name}</p>
                  <p className="text-[11px] text-muted-foreground">{product.details}</p>
                </TableCell>
                <TableCell className="text-sm">{product.price}</TableCell>
                <TableCell className="text-sm">{product.availability}</TableCell>
                <TableCell>
                  <Badge
                    variant="secondary"
                    className={`text-[11px] ${
                      product.status === "active"
                        ? "bg-primary/10 text-primary"
                        : "bg-muted text-muted-foreground"
                    }`}
                    data-testid={`badge-product-status-${product.id}`}
                  >
                    {product.status === "active" ? "Aktiv" : "Pausiert"}
                  </Badge>
                </TableCell>
                <TableCell className="text-right">
                  {product.status === "active" ? (
                    <Button
                      variant="ghost"
                      size="sm"
                      className="text-primary text-xs p-0 h-auto hover:bg-transparent hover:underline"
                      onClick={() => onEditProduct?.(product.id)}
                      data-testid={`button-edit-product-${product.id}`}
                    >
                      Bearbeiten
                    </Button>
                  ) : (
                    <Button
                      variant="ghost"
                      size="sm"
                      className="text-primary text-xs p-0 h-auto hover:bg-transparent hover:underline"
                      onClick={() => onReactivateProduct?.(product.id)}
                      data-testid={`button-reactivate-product-${product.id}`}
                    >
                      Reaktivieren
                    </Button>
                  )}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </Card>
  );
}
