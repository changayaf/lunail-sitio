import { useState } from "react";
import { buildDualWhatsAppOrder, formatDualPrice, formatPrice, getDualPrice } from "@/lib/pricing";
import { useProducts } from "@/hooks/useProducts";
import { toast } from "sonner";
import { Minus, Plus, ShoppingBag, Trash2, MessageCircle } from "lucide-react";
import { useCart } from "@/contexts/CartContext";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Separator } from "@/components/ui/separator";

const WHATSAPP_NUMBER = "5356441571";

const CartDrawer = () => {
  const {
    items,
    removeFromCart,
    updateQuantity,
    clearCart,
    totalItems,
    totals,
    pricesReady,
    isCartOpen,
    setIsCartOpen,
  } = useCart();

  const { refetch } = useProducts();
  const [isSending, setIsSending] = useState(false);

  const handleSendWhatsApp = async () => {
    if (isSending) return;
    setIsSending(true);
    // Open synchronously to avoid popup blocking on mobile; fill after refreshing prices.
    const target = window.open("about:blank", "_blank");
    try {
      const result = await refetch();
      if (result.error || !result.data) throw new Error("No se pudieron comprobar los precios. Inténtalo de nuevo.");
      const currentItems = items.map((item) => {
        const product = result.data.find((entry) => entry.id === item.id);
        if (!product || !product.is_active) throw new Error(`${item.name} ya no está disponible. Retíralo del carrito.`);
        return { ...item, ...getDualPrice(product), name: product.name, description: product.description || undefined };
      });
      const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(buildDualWhatsAppOrder(currentItems))}`;
      if (target) {
        target.opener = null;
        target.location.href = url;
      } else {
        window.location.assign(url);
      }
      clearCart();
      setIsCartOpen(false);
    } catch (error) {
      target?.close();
      toast.error(error instanceof Error ? error.message : "No se pudo enviar el pedido.");
    } finally {
      setIsSending(false);
    }
  };

  return (
    <Sheet open={isCartOpen} onOpenChange={setIsCartOpen}>
      <SheetContent className="w-full sm:max-w-lg flex flex-col">
        <SheetHeader>
          <SheetTitle className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5" />
            Mi Carrito ({totalItems})
          </SheetTitle>
        </SheetHeader>

        {items.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center text-center py-12">
            <ShoppingBag className="w-16 h-16 text-muted-foreground/50 mb-4" />
            <p className="text-muted-foreground">Tu carrito está vacío</p>
            <p className="text-sm text-muted-foreground/70 mt-1">
              Agrega productos para comenzar
            </p>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto py-4 space-y-4">
              {items.map((item) => (
                <div
                  key={item.id}
                  className="flex gap-4 p-3 bg-muted/30 rounded-lg"
                >
                  <div className="w-20 h-20 rounded-md overflow-hidden bg-muted flex-shrink-0">
                    <img
                      src={item.imageUrl}
                      alt={item.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-medium text-sm line-clamp-2">
                      {item.name}
                    </h4>
                    {item.description ? (
                      <p className="mt-1 text-xs text-muted-foreground line-clamp-2">
                        {item.description}
                      </p>
                    ) : null}
                    <p className="text-primary font-semibold mt-1">
                      {formatDualPrice(item)}
                    </p>
                    <div className="flex items-center gap-2 mt-2">
                      <Button
                        variant="outline"
                        size="icon"
                        className="h-7 w-7 shrink-0"
                        onClick={() =>
                          updateQuantity(item.id, item.quantity - 1)
                        }
                      >
                        <Minus className="w-3 h-3" />
                      </Button>
                      <span className="w-8 shrink-0 text-center text-sm font-medium">
                        {item.quantity}
                      </span>
                      <Button
                        variant="outline"
                        size="icon"
                        className="h-7 w-7 shrink-0"
                        onClick={() =>
                          updateQuantity(item.id, item.quantity + 1)
                        }
                      >
                        <Plus className="w-3 h-3" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-7 w-7 ml-auto shrink-0 text-destructive hover:text-destructive"
                        onClick={() => removeFromCart(item.id)}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="border-t pt-4 space-y-4">
              <div className="space-y-2">
                <div className="flex justify-between items-center gap-3">
                  <span className="text-lg font-semibold">Total MN</span>
                  <span className="text-xl font-bold text-primary">{formatPrice(totals.MN, "MN")}</span>
                </div>
                <div className="flex justify-between items-center gap-3">
                  <span className="text-lg font-semibold">Total USD</span>
                  <span className="text-xl font-bold text-primary">
                    {totals.USD == null ? "No disponible" : formatPrice(totals.USD, "USD")}
                  </span>
                </div>
                <p className="text-xs text-muted-foreground">
                  {totals.USD == null ? "Algún producto no tiene precio en USD." : "Puedes pagar en cualquiera de las dos monedas."}
                </p>
              </div>
              <Button
                className="w-full gap-2"
                onClick={handleSendWhatsApp}
                disabled={!pricesReady || isSending}
              >
                <MessageCircle className="w-4 h-4" />
                {isSending ? "Comprobando precios..." : "Enviar pedido por WhatsApp"}
              </Button>
              <Button
                variant="outline"
                className="w-full"
                onClick={clearCart}
              >
                Vaciar carrito
              </Button>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
};

export default CartDrawer;
