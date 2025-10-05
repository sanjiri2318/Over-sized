import { useState } from "react";
import { useParams, Link, Navigate } from "react-router-dom";
import { ArrowLeft, Heart, Star, Truck, RefreshCw, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useCart } from "@/contexts/CartContext";
import productWhite from "@/assets/product-white-tee.jpg";
import productSage from "@/assets/product-sage-tee.jpg";
import productCream from "@/assets/product-cream-tee.jpg";

const ProductDetail = () => {
  const { id } = useParams();
  const { addToCart } = useCart();
  const [selectedColor, setSelectedColor] = useState("");
  const [selectedSize, setSelectedSize] = useState("");
  const [quantity, setQuantity] = useState(1);

  // Sample products data
  const allProducts = [
    {
      id: "1",
      name: "Classic White Measure-It Tee",
      price: 1499,
      originalPrice: 1999,
      image: productWhite,
      colors: [
        { name: "Black", value: "#000000" },
        { name: "White", value: "#ffffff" },
        { name: "Grey", value: "#808080" },
        { name: "Pink", value: "#ffc0cb" },
        { name: "Green", value: "#008000" },
        { name: "Red", value: "#ff0000" },
        { name: "Dark Blue", value: "#000080" },
        { name: "Lavender", value: "#e6e6fa" },
        { name: "Sky Blue", value: "#87ceeb" },
        { name: "Maroon", value: "#800000" }
      ],
      sizes: ["xs", "s", "m", "L"],
      onSale: true,
      description: "Experience ultimate comfort with our Classic White Measure-It Tee. Made from 100% premium cotton, this tee offers a relaxed fit that's perfect for everyday wear. The Measure-It design provides a modern streetwear aesthetic while maintaining comfort throughout the day.",
      features: [
        "100% Premium Cotton",
        "Measure-It Fit",
        "Pre-shrunk Fabric",
        "Reinforced Seams",
        "Machine Washable"
      ]
    },
    {
      id: "2",
      name: "Sage Green Essential Tee",
      price: 1699,
      image: productSage,
      colors: [
        { name: "Black", value: "#000000" },
        { name: "White", value: "#ffffff" },
        { name: "Grey", value: "#808080" },
        { name: "Pink", value: "#ffc0cb" },
        { name: "Green", value: "#008000" },
        { name: "Red", value: "#ff0000" },
        { name: "Dark Blue", value: "#000080" },
        { name: "Lavender", value: "#e6e6fa" },
        { name: "Sky Blue", value: "#87ceeb" },
        { name: "Maroon", value: "#800000" }
      ],
      sizes: ["xs", "s", "m", "L"],
      description: "Our Sage Green Essential Tee combines earthy tones with modern comfort. This versatile piece is perfect for layering or wearing solo, offering a relaxed fit that complements any wardrobe.",
      features: [
        "100% Premium Cotton",
        "Measure-It Fit",
        "Pre-shrunk Fabric",
        "Reinforced Seams",
        "Machine Washable"
      ]
    },
    {
      id: "3",
      name: "Cream Comfort Measure-It Tee",
      price: 1599,
      image: productCream,
      colors: [
        { name: "Black", value: "#000000" },
        { name: "White", value: "#ffffff" },
        { name: "Grey", value: "#808080" },
        { name: "Pink", value: "#ffc0cb" },
        { name: "Green", value: "#008000" },
        { name: "Red", value: "#ff0000" },
        { name: "Dark Blue", value: "#000080" },
        { name: "Lavender", value: "#e6e6fa" },
        { name: "Sky Blue", value: "#87ceeb" },
        { name: "Maroon", value: "#800000" }
      ],
      sizes: ["xs", "s", "m", "L"],
      description: "Soft, comfortable, and effortlessly stylish. Our Cream Comfort Measure-It Tee is your go-to choice for a relaxed yet put-together look.",
      features: [
        "100% Premium Cotton",
        "Measure-It Fit",
        "Pre-shrunk Fabric",
        "Reinforced Seams", 
        "Machine Washable"
      ]
    }
  ];

  const product = allProducts.find(p => p.id === id);

  if (!product) {
    return <Navigate to="/shop" replace />;
  }

  const handleAddToCart = () => {
    if (!selectedColor || !selectedSize) {
      return;
    }
    
    addToCart(product, selectedColor, selectedSize, quantity);
  };

  const sizeLabels = {
    xs: "Extra Small",
    s: "Small", 
    m: "Medium",
    L: "Large"
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back Button */}
        <div className="mb-6">
          <Link to="/shop">
            <Button variant="ghost" className="text-muted-foreground hover:text-foreground">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Shop
            </Button>
          </Link>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Product Image */}
          <div className="space-y-4">
            <div className="aspect-square rounded-lg overflow-hidden bg-muted">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Product Details */}
          <div className="space-y-6">
            <div>
              <div className="flex items-center gap-2 mb-2">
                {product.onSale && <Badge variant="destructive">Sale</Badge>}
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  ))}
                  <span className="ml-2 text-sm text-muted-foreground">(127 reviews)</span>
                </div>
              </div>
              
              <h1 className="text-3xl font-bold text-foreground mb-4">{product.name}</h1>
              
              <div className="flex items-center space-x-2 mb-4">
                <span className="text-2xl font-bold text-foreground">₹{product.price}</span>
                {product.originalPrice && (
                  <span className="text-lg text-muted-foreground line-through">
                    ₹{product.originalPrice}
                  </span>
                )}
              </div>

              <p className="text-muted-foreground">{product.description}</p>
            </div>

            {/* Color Selection */}
            <div className="space-y-4">
              <div>
                <h3 className="text-sm font-medium text-foreground mb-3">
                  Color: {selectedColor || "Select a color"}
                </h3>
                <div className="grid grid-cols-5 gap-2">
                  {product.colors.map((color) => (
                    <button
                      key={color.name}
                      onClick={() => setSelectedColor(color.name)}
                      className={`w-12 h-12 rounded-lg border-2 transition-all ${
                        selectedColor === color.name
                          ? "border-primary scale-110"
                          : "border-border hover:border-muted-foreground"
                      }`}
                      style={{ backgroundColor: color.value }}
                      title={color.name}
                    />
                  ))}
                </div>
              </div>

              {/* Size Selection */}
              <div>
                <h3 className="text-sm font-medium text-foreground mb-3">
                  Size: {selectedSize || "Select a size"}
                </h3>
                <div className="grid grid-cols-4 gap-2">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`py-2 px-3 text-sm font-medium rounded-lg border transition-all ${
                        selectedSize === size
                          ? "bg-primary text-primary-foreground border-primary"
                          : "bg-background border-border hover:border-muted-foreground"
                      }`}
                    >
                      {sizeLabels[size as keyof typeof sizeLabels]}
                    </button>
                  ))}
                </div>
              </div>

              {/* Quantity */}
              <div>
                <h3 className="text-sm font-medium text-foreground mb-3">Quantity</h3>
                <div className="flex items-center space-x-3">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  >
                    -
                  </Button>
                  <span className="text-foreground font-medium w-8 text-center">{quantity}</span>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setQuantity(quantity + 1)}
                  >
                    +
                  </Button>
                </div>
              </div>
            </div>

            {/* Add to Cart */}
            <div className="space-y-4">
              <Button
                size="lg"
                className="w-full"
                onClick={handleAddToCart}
                disabled={!selectedColor || !selectedSize}
              >
                Add to Cart - ₹{product.price * quantity}
              </Button>
              
              <Button variant="outline" size="lg" className="w-full">
                <Heart className="h-4 w-4 mr-2" />
                Add to Wishlist
              </Button>
            </div>

            {/* Features */}
            <div className="border-t border-border pt-6">
              <h3 className="text-lg font-semibold text-foreground mb-4">Features</h3>
              <ul className="space-y-2">
                {product.features.map((feature, index) => (
                  <li key={index} className="text-muted-foreground">• {feature}</li>
                ))}
              </ul>
            </div>

            {/* Shipping Info */}
            <div className="border-t border-border pt-6">
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <Truck className="h-5 w-5 text-muted-foreground" />
                  <span className="text-sm text-muted-foreground">
                    Free shipping on orders over ₹2500
                  </span>
                </div>
                <div className="flex items-center space-x-3">
                  <RefreshCw className="h-5 w-5 text-muted-foreground" />
                  <span className="text-sm text-muted-foreground">
                    30-day return policy
                  </span>
                </div>
                <div className="flex items-center space-x-3">
                  <Shield className="h-5 w-5 text-muted-foreground" />
                  <span className="text-sm text-muted-foreground">
                    1-year quality guarantee
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;