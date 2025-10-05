import { useState } from "react";
import { Heart, ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";
import { useCart } from "@/contexts/CartContext";

interface ProductCardProps {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  colors: string[] | { name: string; value: string }[];
  sizes: string[];
  onSale?: boolean;
}

const ProductCard = ({
  id,
  name,
  price,
  originalPrice,
  image,
  colors,
  sizes,
  onSale = false,
}: ProductCardProps) => {
  const [isLiked, setIsLiked] = useState(false);
  const { addToCart } = useCart();
  
  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    // Get default color and size
    const defaultColor = typeof colors[0] === 'string' ? colors[0] : colors[0]?.name || 'Black';
    const defaultSize = sizes[0];
    
    const productData = {
      id,
      name, 
      price,
      originalPrice,
      image,
      colors,
      sizes
    };
    
    addToCart(productData, defaultColor, defaultSize, 1);
  };

  const discountPercentage = originalPrice
    ? Math.round(((originalPrice - price) / originalPrice) * 100)
    : 0;

  return (
    <Link to={`/product/${id}`} className="block">
      <div className="group bg-card rounded-lg shadow-soft hover:shadow-card transition-all duration-300 overflow-hidden">
        <div className="relative aspect-square overflow-hidden bg-store-warm-gray">
          <img
            src={image}
            alt={name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          {onSale && (
            <Badge
              variant="destructive"
              className="absolute top-3 left-3 bg-red-500 text-white"
            >
              -{discountPercentage}%
            </Badge>
          )}
          <Button
            variant="ghost"
            size="sm"
            className={`absolute top-3 right-3 p-2 rounded-full transition-colors ${
              isLiked
                ? "bg-red-100 text-red-500 hover:bg-red-200"
                : "bg-white/80 text-muted-foreground hover:bg-white hover:text-red-500"
            }`}
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              setIsLiked(!isLiked);
            }}
          >
            <Heart className={`h-4 w-4 ${isLiked ? "fill-current" : ""}`} />
          </Button>
        </div>

        <div className="p-4">
          <h3 className="font-medium text-lg text-foreground mb-2 group-hover:text-primary transition-colors">
            {name}
          </h3>

          <div className="flex items-center gap-2 mb-3">
            <span className="text-xl font-semibold text-foreground">₹{price}</span>
            {originalPrice && (
              <span className="text-sm text-muted-foreground line-through">
                ₹{originalPrice}
              </span>
            )}
          </div>

          <div className="flex items-center gap-2 mb-3">
            <span className="text-sm text-muted-foreground">Colors:</span>
            <div className="flex gap-1">
              {colors.slice(0, 4).map((color, index) => (
                <div
                  key={index}
                  className="w-6 h-6 rounded-full border-2 border-border"
                  style={{ 
                    backgroundColor: typeof color === 'string' ? color : color.value 
                  }}
                  aria-label={typeof color === 'string' ? color : color.name}
                />
              ))}
              {colors.length > 4 && (
                <span className="text-xs px-2 py-1 bg-muted rounded text-muted-foreground">
                  +{colors.length - 4}
                </span>
              )}
            </div>
          </div>

          <div className="flex items-center gap-2 mb-4">
            <span className="text-sm text-muted-foreground">Sizes:</span>
            <div className="flex gap-1">
              {sizes.slice(0, 3).map((size) => (
                <span
                  key={size}
                  className="text-xs px-2 py-1 bg-muted rounded text-muted-foreground"
                >
                  {size.toUpperCase()}
                </span>
              ))}
              {sizes.length > 3 && (
                <span className="text-xs px-2 py-1 bg-muted rounded text-muted-foreground">
                  +{sizes.length - 3}
                </span>
              )}
            </div>
          </div>

          <Button
            onClick={handleAddToCart}
            className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-colors"
            variant="outline"
          >
            <ShoppingCart className="w-4 h-4 mr-2" />
            Add to Cart
          </Button>
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;