import type { Product } from "@/db/schema";
import Image from "next/image";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <div className="group rounded-2xl border border-gray-200 bg-white p-4 shadow-sm transition-all hover:shadow-lg">
      <div className="relative mb-4 aspect-square overflow-hidden rounded-xl bg-gray-100">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover transition-transform group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
        />
      </div>
      <div className="space-y-2">
        <span className="inline-block rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-600">
          {product.category}
        </span>
        <h3 className="text-lg font-semibold text-gray-900">{product.name}</h3>
        <p className="line-clamp-2 text-sm text-gray-500">
          {product.description}
        </p>
        <div className="flex items-center justify-between pt-2">
          <span className="text-xl font-bold text-gray-900">
            ${product.price}
          </span>
          <span
            className={`text-sm font-medium ${
              product.stock > 0 ? "text-green-600" : "text-red-500"
            }`}
          >
            {product.stock > 0 ? `${product.stock} in stock` : "Out of stock"}
          </span>
        </div>
        <button className="mt-2 w-full rounded-xl bg-black py-3 text-sm font-medium text-white transition-colors hover:bg-gray-800">
          Add to Cart
        </button>
      </div>
    </div>
  );
}
