import { getDualPrice } from "@/lib/pricing";
import { useState } from "react";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import ProductCard from "@/components/ProductCard";
import ProductDetailDrawer from "@/components/ProductDetailDrawer";
import Footer from "@/components/Footer";
import { useCategories } from "@/hooks/useCategories";
import { useProducts } from "@/hooks/useProducts";

interface DisplayProduct {
  id: string;
  name: string;
  price: number;
  priceUsd: number | null;
  description: string;
  imageUrl: string;
  category: string;
  isNew: boolean;
}

const Index = () => {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedProduct, setSelectedProduct] = useState<DisplayProduct | null>(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  // Fetch from database
  const { data: categories = [], isLoading: categoriesLoading } = useCategories();
  const { data: products = [], isLoading: productsLoading } = useProducts();

  // Transform products for display - only show active products
  const displayProducts = products
    .filter(p => p.is_active)
    .map(p => ({
      id: p.id,
      name: p.name,
      ...getDualPrice(p),
      description: p.description || "",
      imageUrl: p.image_url || "",
      category: p.categories?.name || "Sin categoría",
      isNew: p.is_new,
    }));

  const filteredProducts = selectedCategory
    ? displayProducts.filter((product) => product.category.toLowerCase() === selectedCategory.toLowerCase())
    : displayProducts;

  // Get product count per category
  const getCategoryCount = (categoryId: string) => 
    products.filter(p => p.category_id === categoryId && p.is_active).length;

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main>
        {/* Hero Section */}
        <Hero />


        {/* Products Section */}
        <section id="catalogo" className="py-12 md:py-20 px-4 md:px-0 bg-muted/30">
          <div className="container mx-auto">
            <div className="flex flex-col gap-4 mb-8">
              <div>
                <h2 className="text-xl md:text-3xl font-display font-bold text-foreground">
                  Catálogo de productos
                </h2>
                <p className="text-muted-foreground text-sm mt-1">
                  {filteredProducts.length} producto{filteredProducts.length !== 1 ? 's' : ''} disponible{filteredProducts.length !== 1 ? 's' : ''}
                </p>
              </div>

              {/* Compact Category Filter - Horizontal scroll on mobile */}
              <div className="overflow-x-auto -mx-4 px-4 md:mx-0 md:px-0">
                <div className="flex gap-2 pb-2 md:pb-0 md:flex-wrap min-w-max md:min-w-0">
                  <button
                    onClick={() => setSelectedCategory(null)}
                    className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all duration-200 whitespace-nowrap ${
                      selectedCategory === null
                        ? "bg-primary text-primary-foreground shadow-sm"
                        : "bg-card text-muted-foreground hover:text-foreground border border-border"
                    }`}
                  >
                    Todos ({displayProducts.length})
                  </button>
                  {categories.map((category) => (
                    <button
                      key={category.id}
                      onClick={() => setSelectedCategory(category.name)}
                      className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all duration-200 whitespace-nowrap ${
                        selectedCategory === category.name
                          ? "bg-primary text-primary-foreground shadow-sm"
                          : "bg-card text-muted-foreground hover:text-foreground border border-border"
                      }`}
                    >
                      {category.name} ({getCategoryCount(category.id)})
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {productsLoading ? (
              <div className="text-center py-8 text-muted-foreground">Cargando productos...</div>
            ) : filteredProducts.length === 0 ? (
              <div className="text-center py-12 text-muted-foreground">
                No hay productos disponibles
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 md:gap-6">
                {filteredProducts.map((product, index) => (
                  <div
                    key={product.id}
                    className="animate-scale-in"
                    style={{ animationDelay: `${index * 0.05}s` }}
                  >
                    <ProductCard
                      id={product.id}
                      name={product.name}
                      price={product.price}
                      priceUsd={product.priceUsd}
                      description={product.description}
                      imageUrl={product.imageUrl}
                      category={product.category}
                      isNew={product.isNew}
                      onOpenDetail={() => {
                        setSelectedProduct(product);
                        setIsDrawerOpen(true);
                      }}
                    />
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-12 md:py-20 px-4 md:px-0 bg-hero-gradient">
          <div className="container mx-auto text-center">
            <h2 className="text-2xl md:text-4xl font-display font-bold text-foreground mb-3 md:mb-4">
              ¿Lista para brillar?
            </h2>
            <p className="text-muted-foreground text-sm md:text-base max-w-xl mx-auto mb-6 md:mb-8">
              ¿Tienes dudas o quieres hacer un pedido? Contáctanos directamente por WhatsApp.
            </p>
            <a
              href="https://wa.me/5356441571"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 md:gap-3 px-6 py-3 md:px-8 md:py-4 bg-[#25D366] text-primary-foreground rounded-lg font-medium hover:bg-[#20bd5a] transition-colors shadow-lg hover:shadow-xl text-sm md:text-base"
            >
              <svg className="w-5 h-5 md:w-6 md:h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              Escríbenos por WhatsApp
            </a>
          </div>
        </section>
      </main>

      <Footer />

      {/* Product Detail Drawer for mobile */}
      <ProductDetailDrawer
        isOpen={isDrawerOpen}
        onClose={() => {
          setIsDrawerOpen(false);
          setSelectedProduct(null);
        }}
        product={selectedProduct}
      />
    </div>
  );
};

export default Index;
