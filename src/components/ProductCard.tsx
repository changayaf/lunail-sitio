import { formatDualPrice } from "@/lib/pricing";
import { Check, ShoppingCart } from "lucide-react";
import { useCart } from "@/contexts/CartContext";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

interface ProductCardProps {
  id: string;
  name: string;
  price: number;
  priceUsd: number | null;
  description: string;
  imageUrl: string;
  category: string;
  isNew?: boolean;
  onOpenDetail?: () => void;
}

const ProductCard = ({ id, name, price, priceUsd, description, imageUrl, category, isNew, onOpenDetail }: ProductCardProps) => {
  const { items, addToCart } = useCart();

  const isInCart = items.some((item) => item.id === String(id));

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    addToCart({ id, name, description, price, priceUsd, imageUrl });
    toast.success(`${name} agregado al carrito`);
  };

  const handleCardClick = () => {
    if (onOpenDetail) {
      onOpenDetail();
    }
  };

  return (
    <article 
      className="group bg-card rounded-xl md:rounded-2xl overflow-hidden shadow-card hover:shadow-hover transition-all duration-300 cursor-pointer"
      onClick={handleCardClick}
    >
      <div className="relative aspect-square overflow-hidden bg-muted">
        <img
          src={imageUrl}
          alt={name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <span className="absolute top-2 left-2 md:top-4 md:left-4 px-2 py-0.5 md:px-3 md:py-1 bg-accent text-accent-foreground text-[10px] md:text-xs font-medium rounded-full">
          {category}
        </span>
        {isNew && (
          <span className="absolute top-2 right-2 md:top-4 md:right-4 flex items-center gap-1 px-2 py-0.5 md:px-2.5 md:py-1 rounded-full text-[10px] md:text-xs font-semibold tracking-wide uppercase text-primary-foreground bg-gradient-to-r from-primary to-accent shadow-soft animate-shimmer overflow-hidden">
            <svg className="w-2.5 h-2.5 md:w-3 md:h-3" viewBox="0 0 24 24" fill="currentColor" stroke="none">
              <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z"/>
            </svg>
            Nuevo
          </span>
        )}
        {/* Mobile hint to tap for details - always visible on mobile */}
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/50 to-transparent sm:hidden flex items-end justify-center pb-2 pt-8">
          <span className="text-white text-[10px] font-medium px-2 py-0.5 bg-black/40 rounded-full backdrop-blur-sm">
            Toca para ver más
          </span>
        </div>
      </div>
      
      <div className="p-3 md:p-5">
        <h3 className="font-display font-semibold text-sm md:text-lg text-card-foreground mb-1 md:mb-2 line-clamp-1">
          {name}
        </h3>
        <p className="text-xs md:text-sm text-muted-foreground mb-3 md:mb-4 line-clamp-2">
          {description}
        </p>
        
        <div className="flex items-center justify-between gap-2">
          <span className="text-sm md:text-xl font-bold text-primary min-w-0 break-words">
            {formatDualPrice({ price, priceUsd })}
          </span>
          <Button
            size="sm"
            variant={isInCart ? "secondary" : "default"}
            onClick={handleAddToCart}
            className="shrink-0 gap-1 md:gap-2 text-xs md:text-sm px-2 md:px-3"
          >
            {isInCart ? (
              <Check className="w-3.5 h-3.5 md:w-4 md:h-4" />
            ) : (
              <ShoppingCart className="w-3.5 h-3.5 md:w-4 md:h-4" />
            )}
            <span className="hidden sm:inline">
              {isInCart ? "Agregar más" : "Agregar"}
            </span>
          </Button>
        </div>
      </div>
    </article>
  );
};

export default ProductCard;
