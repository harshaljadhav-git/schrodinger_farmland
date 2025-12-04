import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Minus, Plus } from "lucide-react";

interface QuantitySelectorProps {
  initialValue?: number;
  min?: number;
  max?: number;
  onChange?: (value: number) => void;
}

export default function QuantitySelector({
  initialValue = 1,
  min = 1,
  max = 99,
  onChange,
}: QuantitySelectorProps) {
  const [quantity, setQuantity] = useState(initialValue);

  const handleDecrement = () => {
    if (quantity > min) {
      const newValue = quantity - 1;
      setQuantity(newValue);
      onChange?.(newValue);
    }
  };

  const handleIncrement = () => {
    if (quantity < max) {
      const newValue = quantity + 1;
      setQuantity(newValue);
      onChange?.(newValue);
    }
  };

  return (
    <div className="flex items-center border rounded-full overflow-hidden bg-card" data-testid="quantity-selector">
      <Button
        variant="ghost"
        size="sm"
        className="rounded-none border-r h-9 px-3"
        onClick={handleDecrement}
        disabled={quantity <= min}
        data-testid="button-quantity-decrease"
      >
        <Minus className="h-3 w-3" />
      </Button>
      <span className="px-4 py-1.5 text-sm min-w-[40px] text-center" data-testid="text-quantity">
        {quantity}
      </span>
      <Button
        variant="ghost"
        size="sm"
        className="rounded-none border-l h-9 px-3"
        onClick={handleIncrement}
        disabled={quantity >= max}
        data-testid="button-quantity-increase"
      >
        <Plus className="h-3 w-3" />
      </Button>
    </div>
  );
}
