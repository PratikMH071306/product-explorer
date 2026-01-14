import { fetchProductById } from "@/lib/api";

interface Props {
  params: { id: string };
}

export default async function ProductPage({ params }: Props) {
  const product = await fetchProductById(params.id);

  return (
    <div className="p-6 max-w-4xl mx-auto grid md:grid-cols-2 gap-6">
      <img
        src={product.image}
        alt={product.title}
        className="w-full h-80 object-contain"
      />
      <div>
        <h1 className="text-2xl font-bold mb-2">{product.title}</h1>
        <p className="text-gray-600 mb-4">{product.description}</p>
        <p className="text-xl font-semibold">₹ {product.price}</p>
        <p className="mt-2 text-sm text-gray-500">{product.category}</p>
      </div>
    </div>
  );
}
