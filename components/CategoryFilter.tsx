import { Product } from "@/types/product";

interface Props {
  products: Product[];
  value: string;
  onChange: (v: string) => void;
}

export default function CategoryFilter({ products, value, onChange }: Props) {
  const categories = Array.from(new Set(products.map((p) => p.category)));

  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="border rounded px-3 py-2"
    >
      <option value="all">All Categories</option>
      {categories.map((c) => (
        <option key={c} value={c}>
          {c}
        </option>
      ))}
    </select>
  );
}
