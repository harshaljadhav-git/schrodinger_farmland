import ProductTable from "../ProductTable";

export default function ProductTableExample() {
  const products = [
    {
      id: "1",
      name: 'Rindfleisch-Paket "Grill & Genuss"',
      details: "3 kg • gekühlter Versand",
      price: "54,00 €",
      availability: "12 verfügbar",
      status: "active" as const,
    },
    {
      id: "2",
      name: "Speisekartoffeln festkochend (5 kg)",
      details: "Ab Hof & Versand",
      price: "7,90 €",
      availability: "48 verfügbar",
      status: "active" as const,
    },
    {
      id: "3",
      name: "Gemischte Suppenknochen",
      details: "2 kg • nur Abholung",
      price: "8,50 €",
      availability: "Ausverkauft",
      status: "paused" as const,
    },
  ];

  return (
    <ProductTable
      products={products}
      onAddProduct={() => console.log("Add product")}
      onEditProduct={(id) => console.log("Edit product:", id)}
      onReactivateProduct={(id) => console.log("Reactivate product:", id)}
    />
  );
}
