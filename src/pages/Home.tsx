import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import ProductCard from "@/components/ProductCard";
import heroImage from "@/assets/hero-image.jpg";
import productWhite from "@/assets/product-white-tee.jpg";
import productSage from "@/assets/product-sage-tee.jpg";
import productCream from "@/assets/product-cream-tee.jpg";

const Home = () => {
  const featuredProducts = [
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
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden bg-gradient-hero">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${heroImage})` }}
        >
          <div className="absolute inset-0 bg-black/20"></div>
        </div>
        
        <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-4">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            Express Your
            <br />
            <span className="text-store-cream">Individuality</span>
          </h1>
          <p className="text-xl md:text-2xl mb-8 max-w-2xl mx-auto text-white/90">
            Premium Measure-It streetwear that combines comfort with contemporary style
          </p>
          <Link to="/shop">
            <Button size="lg" className="bg-white text-black hover:bg-store-warm-gray text-lg px-8 py-4">
              Shop Now
            </Button>
          </Link>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Featured Collection
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Discover our most popular Measure-It tees, crafted with premium materials 
            for the perfect blend of style and comfort.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} {...product} />
          ))}
        </div>

        <div className="text-center mt-12">
          <Link to="/shop">
            <Button variant="outline" size="lg" className="px-8 py-4">
              View All Products
            </Button>
          </Link>
        </div>
      </section>

      {/* Brand Values */}
      <section className="py-16 bg-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div className="p-6">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl text-primary-foreground">♻️</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">Sustainable</h3>
              <p className="text-muted-foreground">
                Made with eco-friendly materials and ethical manufacturing practices.
              </p>
            </div>
            <div className="p-6">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl text-primary-foreground">🌟</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">Premium Quality</h3>
              <p className="text-muted-foreground">
                Carefully selected fabrics that are soft, durable, and comfortable.
              </p>
            </div>
            <div className="p-6">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl text-primary-foreground">🚀</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">Fast Delivery</h3>
              <p className="text-muted-foreground">
                Free shipping on orders over ₹2500 with express delivery options.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;