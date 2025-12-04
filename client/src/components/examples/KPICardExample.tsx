import KPICard from "../KPICard";

export default function KPICardExample() {
  return (
    <div className="max-w-xs">
      <KPICard
        title="Bestellungen (diese Woche)"
        value="18"
        subtitle="+4 im Vergleich zur Vorwoche"
        trend="positive"
      />
    </div>
  );
}
