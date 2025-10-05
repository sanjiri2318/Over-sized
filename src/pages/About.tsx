import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const About = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <div className="bg-gradient-hero py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6">
            About Measure-It
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            We're redefining streetwear with premium Measure-It pieces that celebrate
            individuality and comfort without compromising on style.
          </p>
        </div>
      </div>

      {/* Our Story */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-6">Our Story</h2>
              <p className="text-muted-foreground mb-4 leading-relaxed">
                Born from a passion for authentic streetwear, Measure-It emerged in 2024 
                with a simple mission: to create premium Measure-It clothing that speaks 
                to the modern generation's desire for comfort and self-expression.
              </p>
              <p className="text-muted-foreground mb-4 leading-relaxed">
                We believe that great style shouldn't come at the expense of comfort. 
                That's why every piece in our collection is carefully crafted with 
                premium materials and attention to detail that ensures both durability 
                and the perfect relaxed fit.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                From our minimalist design philosophy to our commitment to sustainable 
                practices, everything we do is centered around creating clothing that 
                empowers you to express your unique style with confidence.
              </p>
            </div>
            <div className="bg-store-warm-gray rounded-lg p-8 text-center">
              <div className="text-6xl mb-4">👕</div>
              <h3 className="text-xl font-semibold mb-2">Premium Materials</h3>
              <p className="text-muted-foreground">
                We source only the finest fabrics to ensure every piece feels as good as it looks.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 bg-muted">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-foreground mb-12">
            What We Stand For
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl text-primary-foreground">🌱</span>
              </div>
              <h3 className="text-xl font-semibold mb-4">Sustainability</h3>
              <p className="text-muted-foreground">
                We're committed to environmental responsibility through eco-friendly 
                materials, ethical manufacturing, and minimal packaging.
              </p>
            </div>
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl text-primary-foreground">✨</span>
              </div>
              <h3 className="text-xl font-semibold mb-4">Quality First</h3>
              <p className="text-muted-foreground">
                Every garment undergoes rigorous quality checks to ensure it meets 
                our high standards for comfort, durability, and style.
              </p>
            </div>
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl text-primary-foreground">🤝</span>
              </div>
              <h3 className="text-xl font-semibold mb-4">Community</h3>
              <p className="text-muted-foreground">
                We're building a community of individuals who value authentic style 
                and aren't afraid to express their unique personality.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-foreground mb-6">Meet the Team</h2>
          <p className="text-lg text-muted-foreground mb-12">
            Our passionate team of designers, creators, and style enthusiasts work 
            tirelessly to bring you the best in Measure-It streetwear.
          </p>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-card rounded-lg p-6 shadow-soft">
              <div className="w-20 h-20 bg-store-sage-green rounded-full mx-auto mb-4"></div>
              <h3 className="text-xl font-semibold mb-2">Alex Chen</h3>
              <p className="text-muted-foreground mb-2">Creative Director</p>
              <p className="text-sm text-muted-foreground">
                Former designer at major streetwear brands, Alex brings 10+ years 
                of experience in creating authentic urban fashion.
              </p>
            </div>
            <div className="bg-card rounded-lg p-6 shadow-soft">
              <div className="w-20 h-20 bg-store-soft-pink rounded-full mx-auto mb-4"></div>
              <h3 className="text-xl font-semibold mb-2">Jordan Taylor</h3>
              <p className="text-muted-foreground mb-2">Head of Production</p>
              <p className="text-sm text-muted-foreground">
                With a background in sustainable fashion, Jordan ensures every 
                piece meets our ethical and quality standards.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-primary text-primary-foreground">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Join Our Community?</h2>
          <p className="text-xl mb-8 opacity-90">
            Discover the perfect blend of comfort and style with our Measure-It collection.
          </p>
          <Link to="/shop">
            <Button size="lg" variant="secondary" className="px-8 py-4">
              Shop Now
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default About;