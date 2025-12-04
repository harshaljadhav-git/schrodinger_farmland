import CategoryFilter from "../CategoryFilter";

export default function CategoryFilterExample() {
  const categories = [
    { id: "all", label: "Alles" },
    { id: "vegetables", label: "Gemüse" },
    { id: "meat", label: "Fleisch & Wurst" },
    { id: "dairy", label: "Milch & Käse" },
    { id: "potatoes", label: "Kartoffeln" },
    { id: "specialty", label: "Honig & Feinkost" },
  ];

  return <CategoryFilter categories={categories} onCategoryChange={(id) => console.log("Selected:", id)} />;
}
