import { Link } from "react-router-dom";
import { useCart } from "@/context/CartContext";
import { toast } from "sonner";

export default function ProductCard({ product, index = 0 }) {
  const { addItem } = useCart();
  return (
    <article
      data-testid={`product-card-${product.slug}`}
      className="hf-product-card group relative"
      style={{ animation: `hfFadeUp 700ms ${index * 80}ms ease-out both` }}
    >
      <Link to={`/product/${product.slug}`} className="block">
        <div className="relative overflow-hidden bg-[#FAF8F5] aspect-[4/5] rounded-sm">
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            className="hf-product-img h-full w-full object-cover"
          />
          {product.featured && (
            <span className="absolute left-4 top-4 text-[10px] tracking-[0.28em] uppercase bg-[#FDFBF7]/90 text-[#4A3B32] px-3 py-1">
              Signature
            </span>
          )}
        </div>
      </Link>
      <div className="mt-5 flex items-start justify-between gap-4">
        <div>
          <Link to={`/product/${product.slug}`} className="block">
            <h3 className="font-serif text-xl text-[#2D2D2D] group-hover:text-[#4A3B32] transition-colors">
              {product.name}
            </h3>
          </Link>
          <p className="mt-1 text-sm text-[#8A837A]">{product.tagline}</p>
          <p className="mt-1 text-xs tracking-[0.2em] uppercase text-[#8A837A]">{product.weight}</p>
        </div>
        <div className="text-right shrink-0">
          <p className="font-serif text-lg text-[#4A3B32]">${product.price.toFixed(2)}</p>
        </div>
      </div>
      <button
        type="button"
        data-testid={`add-to-cart-${product.slug}`}
        onClick={() => {
          addItem(product);
          toast.success(`${product.name} added to cart`);
        }}
        className="mt-4 w-full border border-[#4A3B32] text-[#4A3B32] text-xs tracking-[0.28em] uppercase py-3 hover:bg-[#4A3B32] hover:text-[#FDFBF7] transition-colors"
      >
        Add to Cart
      </button>
    </article>
  );
}
