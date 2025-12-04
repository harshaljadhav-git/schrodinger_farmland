import FarmCard from "../FarmCard";

export default function FarmCardExample() {
  const farm = {
    id: "1",
    name: "Biohof Schröder",
    type: "Familienbetrieb",
    products: "Rindfleisch, Kartoffeln, Getreide",
    location: "Wildeshausen",
    deliveryInfo: "Lieferung & Abholung",
    highlight: "Seit 6 Generationen in Familienhand",
  };

  return (
    <div className="max-w-sm">
      <FarmCard farm={farm} />
    </div>
  );
}
