import { products } from "@/data/products";
import { ProductCard } from "@/components/ProductCard";

export function App() {
  return (
    <div className="min-h-screen bg-background">
      {/* Main */}
      <main className="flex justify-center my-20 mx-2">
        <div>
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </main>
    </div>
  );
}
