import QuantitySelector from "../QuantitySelector";

export default function QuantitySelectorExample() {
  return <QuantitySelector onChange={(value) => console.log("Quantity:", value)} />;
}
