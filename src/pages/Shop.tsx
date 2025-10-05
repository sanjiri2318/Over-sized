import { useState } from "react";
import { Filter, SlidersHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import ProductCard from "@/components/ProductCard";
import productWhite from "@/assets/product-white-tee.jpg";
import productSage from "@/assets/product-sage-tee.jpg";
import productCream from "@/assets/product-cream-tee.jpg";

const Shop = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("featured");
  const [priceRange, setPriceRange] = useState("all");
  const [sizeFilter, setSizeFilter] = useState("all");

  const allProducts = [
    {
      id: "1",
      name: "Classic White Measure-It Tee",
      price: 1499,
      originalPrice: 1999,
      image: productWhite,
      colors: ["#000000", "#ffffff", "#808080", "#ffc0cb", "#008000", "#ff0000", "#000080", "#e6e6fa", "#87ceeb", "#800000"],
      sizes: ["xs", "s", "m", "L"],
      onSale: true,
    },
    {
      id: "2",
      name: "Sage Green Essential Tee",
      price: 1699,
      image: productSage,
      colors: ["#000000", "#ffffff", "#808080", "#ffc0cb", "#008000", "#ff0000", "#000080", "#e6e6fa", "#87ceeb", "#800000"],
      sizes: ["xs", "s", "m", "L"],
    },
    {
      id: "3",
      name: "Cream Comfort Measure-It Tee",
      price: 1599,
      image: productCream,
      colors: ["#000000", "#ffffff", "#808080", "#ffc0cb", "#008000", "#ff0000", "#000080", "#e6e6fa", "#87ceeb", "#800000"],
      sizes: ["xs", "s", "m", "L"],
    },
    {
      id: "4",
      name: "Minimalist Black Measure-It Tee",
      price: 1799,
      image: productWhite,
      colors: ["#000000", "#ffffff", "#808080", "#ffc0cb", "#008000", "#ff0000", "#000080", "#e6e6fa", "#87ceeb", "#800000"],
      sizes: ["xs", "s", "m", "L"],
    },
    {
      id: "5",
      name: "Vintage Gray Measure-It Tee",
      price: 1649,
      originalPrice: 2099,
      image: productSage,
      colors: ["#000000", "#ffffff", "#808080", "#ffc0cb", "#008000", "#ff0000", "#000080", "#e6e6fa", "#87ceeb", "#800000"],
      sizes: ["xs", "s", "m", "L"],
      onSale: true,
    },
    {
      id: "6",
      name: "Sky Blue Relaxed Tee",
      price: 1749,
      image: productCream,
      colors: ["#000000", "#ffffff", "#808080", "#ffc0cb", "#008000", "#ff0000", "#000080", "#e6e6fa", "#87ceeb", "#800000"],
      sizes: ["xs", "s", "m", "L"],
    },
  ];

  // Filter products based on search and filters
  const filteredProducts = allProducts.filter((product) => {
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesPrice = 
      priceRange === "all" || 
      (priceRange === "under-1500" && product.price < 1500) ||
      (priceRange === "1500-1700" && product.price >= 1500 && product.price <= 1700) ||
      (priceRange === "over-1700" && product.price > 1700);
    const matchesSize = sizeFilter === "all" || product.sizes.includes(sizeFilter);
    
    return matchesSearch && matchesPrice && matchesSize;
  });

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-muted py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-bold text-foreground mb-4">Shop Collection</h1>
          <p className="text-lg text-muted-foreground">
            Discover our full range of premium Measure-It streetwear
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Filters & Search */}
        <div className="flex flex-col lg:flex-row gap-4 mb-8 p-6 bg-card rounded-lg shadow-soft">
          <div className="flex-1">
            <Input
              type="text"
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full"
            />
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-full sm:w-40">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="featured">Featured</SelectItem>
                <SelectItem value="price-low">Price: Low to High</SelectItem>
                <SelectItem value="price-high">Price: High to Low</SelectItem>
                <SelectItem value="newest">Newest</SelectItem>
              </SelectContent>
            </Select>

            <Select value={priceRange} onValueChange={setPriceRange}>
              <SelectTrigger className="w-full sm:w-40">
                <SelectValue placeholder="Price Range" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Prices</SelectItem>
                <SelectItem value="under-1500">Under ₹1500</SelectItem>
                <SelectItem value="1500-1700">₹1500 - ₹1700</SelectItem>
                <SelectItem value="over-1700">Over ₹1700</SelectItem>
              </SelectContent>
            </Select>

            <Select value={sizeFilter} onValueChange={setSizeFilter}>
              <SelectTrigger className="w-full sm:w-32">
                <SelectValue placeholder="Size" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Sizes</SelectItem>
                <SelectItem value="xs">Extra Small</SelectItem>
                <SelectItem value="s">Small</SelectItem>
                <SelectItem value="m">Medium</SelectItem>
                <SelectItem value="L">Large</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Results Info */}
        <div className="flex justify-between items-center mb-6">
          <p className="text-muted-foreground">
            Showing {filteredProducts.length} of {allProducts.length} products
          </p>
          <Button variant="outline" size="sm">
            <SlidersHorizontal className="h-4 w-4 mr-2" />
            More Filters
          </Button>
        </div>

        {/* Products Grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} {...product} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <Filter className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-foreground mb-2">No products found</h3>
            <p className="text-muted-foreground">
              Try adjusting your search or filter criteria
            </p>
          </div>
        )}

        {/* Load More (if more products exist) */}
        {filteredProducts.length > 0 && (
          <div className="text-center mt-12">
            <Button variant="outline" size="lg">
              Load More Products
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Shop;