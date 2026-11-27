import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Category, CategoryInput } from "@/hooks/useCategories";
import { Upload } from "lucide-react";

interface CategoryFormProps {
  category?: Category | null;
  onSubmit: (data: CategoryInput) => void;
  onCancel: () => void;
  onUploadImage?: (file: File) => Promise<string>;
  isLoading?: boolean;
}

const CategoryForm = ({ category, onSubmit, onCancel, onUploadImage, isLoading }: CategoryFormProps) => {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [isUploading, setIsUploading] = useState(false);

  useEffect(() => {
    if (category) {
      setName(category.name);
      setDescription(category.description || "");
      setImageUrl(category.image_url || "");
    }
  }, [category]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({
      name: name.trim(),
      description: description.trim() || undefined,
      image_url: imageUrl.trim() || undefined,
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
          placeholder="Nombre de la categoría"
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
          placeholder="Descripción de la categoría"
          className="mt-1"
          rows={3}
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
        <Button type="submit" disabled={isLoading || !name.trim()}>
          {isLoading ? "Guardando..." : category ? "Actualizar" : "Crear"}
        </Button>
        <Button type="button" variant="outline" onClick={onCancel}>
          Cancelar
        </Button>
      </div>
    </form>
  );
};

export default CategoryForm;
