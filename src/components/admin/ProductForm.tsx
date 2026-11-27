import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Product, ProductInput } from "@/hooks/useProducts";
import { Category } from "@/hooks/useCategories";
import { Currency } from "@/lib/pricing";
import { Upload } from "lucide-react";

interface ProductFormProps {
  product?: Product | null;
  categories: Category[];
  onSubmit: (data: ProductInput) => void;
  onCancel: () => void;
  onUploadImage?: (file: File) => Promise<string>;
  isLoading?: boolean;
}

const ProductForm = ({ 
  product, 
  categories, 
  onSubmit, 
  onCancel, 
  onUploadImage,
  isLoading 
}: ProductFormProps) => {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [priceUsd, setPriceUsd] = useState("");
  const [currency, setCurrency] = useState<Currency>("MN");
  const [imageUrl, setImageUrl] = useState("");
  const [categoryId, setCategoryId] = useState<string>("");
  const [isActive, setIsActive] = useState(true);
  const [isNew, setIsNew] = useState(false);
  const [isUploading, setIsUploading] = useState(false);

  useEffect(() => {
    if (product) {
      setName(product.name);
      setDescription(product.description || "");
      setPrice(product.price.toString());
      setPriceUsd(product.price_usd?.toString() ?? "");
      setCurrency(product.published_currency ?? "MN");
      setImageUrl(product.image_url || "");
      setCategoryId(product.category_id || "");
      setIsActive(product.is_active);
      setIsNew(product.is_new ?? false);
    }
  }, [product]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({
      name: name.trim(),
      description: description.trim() || undefined,
      price: parseFloat(price) || 0,
      price_usd: priceUsd === "" ? null : Number(priceUsd),
      published_currency: currency,
      image_url: imageUrl.trim() || undefined,
      category_id: categoryId || null,
      is_active: isActive,
      is_new: isNew,
    });
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && onUploadImage) {
      setIsUploading(true);
      try {
        const url = await onUploadImage(file);
        setImageUrl(url);
      } finally {
        setIsUploading(false);
      }
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <Label htmlFor="name">Nombre *</Label>
        <Input
          id="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Nombre del producto"
          required
          className="mt-1"
        />
      </div>

      <div>
        <Label htmlFor="description">Descripción</Label>
        <Textarea
          id="description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Descripción del producto"
          className="mt-1"
          rows={3}
        />
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <Label htmlFor="price">Precio MN *</Label>
          <Input id="price" type="number" step="0.01" min="0" value={price}
            onChange={(e) => setPrice(e.target.value)} placeholder="0.00" required className="mt-1" />
        </div>
        <div>
          <Label htmlFor="price_usd">Precio USD{currency === "USD" ? " *" : ""}</Label>
          <Input id="price_usd" type="number" step="0.01" min="0" value={priceUsd}
            onChange={(e) => setPriceUsd(e.target.value)} placeholder="0.00" required={currency === "USD"} className="mt-1" />
        </div>
      </div>
      <div>
        <Label htmlFor="published_currency">Moneda publicada</Label>
        <Select value={currency} onValueChange={(value) => setCurrency(value as Currency)}>
          <SelectTrigger id="published_currency" className="mt-1"><SelectValue /></SelectTrigger>
          <SelectContent>
            <SelectItem value="MN">MN — Moneda nacional</SelectItem>
            <SelectItem value="USD">USD — Dólares estadounidenses</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div>
        <Label htmlFor="category">Categoría</Label>
        <Select value={categoryId || "none"} onValueChange={(val) => setCategoryId(val === "none" ? "" : val)}>
          <SelectTrigger className="mt-1">
            <SelectValue placeholder="Seleccionar categoría" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="none">Sin categoría</SelectItem>
            {categories.map((cat) => (
              <SelectItem key={cat.id} value={cat.id}>
                {cat.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="flex items-center justify-between">
        <div>
          <Label htmlFor="is_active">Producto activo</Label>
          <p className="text-sm text-muted-foreground">
            Los productos inactivos no se muestran en la página principal
          </p>
        </div>
        <Switch
          id="is_active"
          checked={isActive}
          onCheckedChange={setIsActive}
        />
      </div>

      <div className="flex items-center justify-between">
        <div>
          <Label htmlFor="is_new">Producto nuevo</Label>
          <p className="text-sm text-muted-foreground">
            Muestra una etiqueta de "Nuevo" en el producto
          </p>
        </div>
        <Switch
          id="is_new"
          checked={isNew}
          onCheckedChange={setIsNew}
        />
      </div>

      <div>
        <Label>Imagen</Label>
        <div className="mt-1 space-y-2">
          <div className="flex gap-2">
            <Input
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
              placeholder="URL de imagen o sube una"
              className="flex-1"
            />
            <label className="cursor-pointer">
              <input
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="hidden"
              />
              <Button type="button" variant="outline" asChild disabled={isUploading}>
                <span>
                  <Upload className="w-4 h-4 mr-2" />
                  {isUploading ? "Subiendo..." : "Subir"}
                </span>
              </Button>
            </label>
          </div>
          {imageUrl && (
            <img
              src={imageUrl}
              alt="Preview"
              className="w-24 h-24 object-cover rounded-lg border"
            />
          )}
        </div>
      </div>

      <div className="flex gap-3 pt-4">
        <Button type="submit" disabled={isLoading || !name.trim() || !price || (currency === "USD" && priceUsd === "")}>
          {isLoading ? "Guardando..." : product ? "Actualizar" : "Crear"}
        </Button>
        <Button type="button" variant="outline" onClick={onCancel}>
          Cancelar
        </Button>
      </div>
    </form>
  );
};

export default ProductForm;
