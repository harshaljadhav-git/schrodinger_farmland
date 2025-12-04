import { useState } from "react";
import { Button } from "@/components/ui/button";

interface Category {
  id: string;
  label: string;
}

interface CategoryFilterProps {
  categories: Category[];
  onCategoryChange?: (categoryId: string) => void;
}

export default function CategoryFilter({ categories, onCategoryChange }: CategoryFilterProps) {
  const [activeCategory, setActiveCategory] = useState("all");

  const handleCategoryClick = (categoryId: string) => {
    setActiveCategory(categoryId);
    onCategoryChange?.(categoryId);
  };

  return (
    <div className="flex flex-wrap gap-2 text-xs" data-testid="category-filter">
      {categories.map((category) => (
        <Button
          key={category.id}
          variant={activeCategory === category.id ? "default" : "outline"}
          size="sm"
          className={`rounded-full text-xs ${
            activeCategory === category.id
              ? "bg-primary/20 text-primary hover:bg-primary/30 border-0"
              : ""
          }`}
          onClick={() => handleCategoryClick(category.id)}
          data-testid={`button-category-${category.id}`}
        >
          {category.label}
        </Button>
      ))}
    </div>
  );
}
