import { formatDualPrice, getDualPrice } from "@/lib/pricing";
import { useState, useMemo } from "react";
import { Search, X } from "lucide-react";
import { useProducts } from "@/hooks/useProducts";
import { useCart } from "@/contexts/CartContext";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

const SearchPopover = () => {
  const [open, setOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const { data: products = [] } = useProducts();
  const { items, addToCart } = useCart();

  const filteredProducts = useMemo(() => {
    if (!searchTerm.trim()) return [];
    
    const term = searchTerm.toLowerCase().trim();
    return products
      .filter(p => p.is_active && p.name.toLowerCase().includes(term))
      .slice(0, 5); // Limitar a 5 resultados
  }, [searchTerm, products]);

  const handleAddToCart = (product: typeof products[0]) => {
    addToCart({
      id: product.id,
      name: product.name,
      description: product.description || undefined,
      ...getDualPrice(product),
      imageUrl: product.image_url || "",
    });
    toast.success(`${product.name} agregado al carrito`);
  };

  const handleClear = () => {
    setSearchTerm("");
  };

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <button className="p-2 text-foreground/70 hover:text-primary transition-colors">
          <Search className="w-5 h-5" />
        </button>
      </PopoverTrigger>
      <PopoverContent className="w-80 p-0" align="end">
        <div className="p-3 border-b border-border">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Buscar productos..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-9 pr-9"
              autoFocus
            />
            {searchTerm && (
              <button
                onClick={handleClear}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        <div className="max-h-80 overflow-y-auto">
          {searchTerm.trim() === "" ? (
            <div className="p-4 text-center text-sm text-muted-foreground">
              Escribe para buscar productos
            </div>
          ) : filteredProducts.length === 0 ? (
            <div className="p-4 text-center text-sm text-muted-foreground">
              No se encontraron productos
            </div>
          ) : (
            <div className="divide-y divide-border">
              {filteredProducts.map((product) => (
                
                <div
                  key={product.id}
                  className="flex items-center gap-3 p-3 hover:bg-muted/50 transition-colors"
                >
                  <div className="w-12 h-12 rounded-lg overflow-hidden bg-muted flex-shrink-0">
                    {product.image_url ? (
                      <img
                        src={product.image_url}
                        alt={product.name}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-muted-foreground">
                        <Search className="w-4 h-4" />
                      </div>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-sm font-medium text-foreground truncate">
                      {product.name}
                    </h4>
                    <p className="text-sm font-semibold text-primary">
                      {formatDualPrice(getDualPrice(product))}
                    </p>
                  </div>
                  <Button
                    size="sm"
                    variant={items.some((item) => item.id === String(product.id)) ? "secondary" : "outline"}
                    onClick={() => handleAddToCart(product)}
                    className="flex-shrink-0"
                  >
                    {items.some((item) => item.id === String(product.id))
                      ? "Agregar más"
                      : "Agregar"}
                  </Button>
                </div>
              ))}
            </div>
          )}
        </div>
      </PopoverContent>
    </Popover>
  );
};

export default SearchPopover;
