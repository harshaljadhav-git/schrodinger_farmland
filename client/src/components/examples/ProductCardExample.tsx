import ProductCard from "../ProductCard";

export default function ProductCardExample() {
  const product = {
    id: "1",
    name: 'Rindfleisch-Paket "Grill & Genuss"',
    description: "3 kg gemischt",
    price: 54.00,
    farmName: "Biohof Schröder",
    imageUrl: "https://images.pexels.com/photos/4109951/pexels-photo-4109951.jpeg?auto=compress&cs=tinysrgb&w=800",
    shippingInfo: "Gekühlter Expressversand",
  };

  return (
    <div className="max-w-xs">
      <ProductCard product={product} />
    </div>
  );
}
