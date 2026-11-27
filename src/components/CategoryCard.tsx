interface CategoryCardProps {
  name: string;
  description: string;
  imageUrl: string;
  productCount: number;
  onClick?: () => void;
}

const CategoryCard = ({ name, description, imageUrl, productCount, onClick }: CategoryCardProps) => {
  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    onClick?.();
    
    // Scroll to catalog section
    const catalogSection = document.getElementById("catalogo");
    if (catalogSection) {
      catalogSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <button
      onClick={handleClick}
      className="group relative block w-full overflow-hidden rounded-2xl aspect-[4/5] shadow-card hover:shadow-hover transition-all duration-300 text-left"
    >
      <img
        src={imageUrl}
        alt={name}
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/20 to-transparent" />
      
      <div className="absolute bottom-0 left-0 right-0 p-6">
        <span className="inline-block px-3 py-1 bg-primary/90 text-primary-foreground text-xs font-medium rounded-full mb-3">
          {productCount} productos
        </span>
        <h3 className="text-xl font-display font-semibold text-card mb-2">
          {name}
        </h3>
        <p className="text-sm text-card/80 line-clamp-2">
          {description}
        </p>
      </div>
    </button>
  );
};

export default CategoryCard;
