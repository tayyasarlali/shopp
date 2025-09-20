"use client";

import Image from "next/image";

interface Product {
  name: string;
  img: string;
  price: string;
}

export default function ProductCard({ product }: { product: Product }) {
  return (
    <div className="p-4 text-center rounded-lg border shadow">
      <Image
        src={product.img} // Must start with "/images/..."
        alt={product.name}
        width={300}
        height={200}
        className="mb-4 mx-auto rounded-lg"
      />
      <h2 className="text-xl font-semibold">{product.name}</h2>
      <p className="text-gray-700">{product.price}</p>
      <button className="mt-2 px-4 py-2 text-white bg-blue-600 rounded hover:bg-blue-700">
        Buy Now
      </button>
    </div>
  );
}
