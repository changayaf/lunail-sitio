import { formatDualPrice } from "@/lib/pricing";
import { Check, ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useCart } from "@/contexts/CartContext";
import { toast } from "sonner";

interface ProductDetailDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  product: {
    id: string;
    name: string;
    price: number;
    priceUsd: number | null;
    description: string;
    imageUrl: string;
    category: string;
  } | null;
}

const ProductDetailDrawer = ({ isOpen, onClose, product }: ProductDetailDrawerProps) => {
  const { items, addToCart } = useCart();

  if (!product) return null;

  const isInCart = items.some((item) => item.id === String(product.id));

  const handleAddToCart = () => {
    addToCart({
      id: product.id,
      name: product.name,
      description: product.description,
      price: product.price,
      priceUsd: product.priceUsd,
      imageUrl: product.imageUrl,
    });
    toast.success(`${product.name} agregado al carrito`);
    onClose();
  };

  return (
    <Dialog 
      open={isOpen} 
      onOpenChange={(open) => !open && onClose()}
    >
      <DialogContent className="max-h-[85vh] max-w-[calc(100vw-2rem)] sm:max-w-md rounded-2xl p-0 gap-0 overflow-hidden">
        <DialogHeader className="relative border-b border-border/50 p-4 pb-3">
          <DialogTitle className="text-lg font-display pr-8 text-left">{product.name}</DialogTitle>
          <span className="inline-block mt-1.5 px-2.5 py-0.5 bg-accent/90 text-accent-foreground text-xs font-medium rounded-full w-fit">
            {product.category}
          </span>
        </DialogHeader>

        <div className="p-4 overflow-y-auto overscroll-contain max-h-[calc(85vh-80px)]">
          {/* Product Image */}
          <div className="relative aspect-square w-full max-w-xs mx-auto rounded-2xl overflow-hidden bg-muted mb-5 shadow-sm">
            <img
              src={product.imageUrl}
              alt={product.name}
              className="w-full h-full object-cover transition-transform duration-300"
            />
          </div>

          {/* Description */}
          <div className="space-y-2 mb-6">
            <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">Descripción</h4>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {product.description || "Sin descripción disponible."}
            </p>
          </div>

          {/* Price and Add to Cart */}
          <div className="flex items-center justify-between gap-4 pt-4 border-t border-border/50">
            <div>
              <p className="text-xs text-muted-foreground">Precio</p>
              <span className="text-xl sm:text-2xl font-bold text-primary break-words">
                {formatDualPrice(product)}
              </span>
            </div>
            <Button
              onClick={handleAddToCart}
              variant={isInCart ? "secondary" : "default"}
              className="gap-2 flex-1 min-w-0 whitespace-normal h-auto min-h-10 max-w-[200px]"
            >
              {isInCart ? (
                <Check className="w-4 h-4" />
              ) : (
                <ShoppingCart className="w-4 h-4" />
              )}
              {isInCart ? "Agregar más" : "Agregar al carrito"}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default ProductDetailDrawer;
