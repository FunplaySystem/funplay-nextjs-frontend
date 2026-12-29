import R, { type Rich } from "@/components/ui/Rich";

export type CityOutdoorGymEquipmentSuppliers3Props = { aText: string; text: string; spanText: string; h2Text: string; pText: Rich };

/** 1 city page, e.g. /outdoor-gym-equipment-manufacturer-supplier-india.html */
export default function CityOutdoorGymEquipmentSuppliers3(p: CityOutdoorGymEquipmentSuppliers3Props) {
  return (
    <section className="fp-local-links pt-40px pb-40px bg-very-light-gray"><div className="container"><nav aria-label="Breadcrumb" className="fs-14 mb-15px"><a href="/">{p.aText}</a>{p.text}<span>{p.spanText}</span></nav><h2 className="h4">{p.h2Text}</h2><p><R v={p.pText} /></p></div></section>
  );
}
