import { useState } from "react";
import { Minus, Plus, Trash2, ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Link, Navigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { useCart } from "@/contexts/CartContext";
import { useToast } from "@/hooks/use-toast";
import { useOrderEmail } from "@/hooks/use-order.email";
import { supabase } from "@/integrations/supabase/client";
import { z } from "zod";

const addressSchema = z.object({
  fullName: z.string().min(2, "Full name is required"),
  phone: z.string().min(10, "Valid phone number is required"),
  addressLine1: z.string().min(5, "Address is required"),
  addressLine2: z.string().optional(),
  city: z.string().min(2, "City is required"),
  state: z.string().min(2, "State is required"),
  postalCode: z.string().min(5, "Valid postal code is required"),
});

const Cart = () => {
  const { user } = useAuth();
  const { cartItems, updateQuantity, removeFromCart, getSubtotal, clearCart } = useCart();
  const { toast } = useToast();
  const { sendOrderEmail } = useOrderEmail();
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [showAddressForm, setShowAddressForm] = useState(false);
  const [addressData, setAddressData] = useState({
    fullName: "",
    phone: "",
    addressLine1: "",
    addressLine2: "",
    city: "",
    state: "",
    postalCode: "",
  });
  const [addressErrors, setAddressErrors] = useState<any>({});

  // Redirect to login if not authenticated
  if (!user && showAddressForm) {
    return <Navigate to="/auth" replace />;
  }

  const subtotal = getSubtotal();
  const shipping = subtotal > 2500 ? 0 : 199;
  const total = subtotal + shipping;

  const handleProceedToCheckout = () => {
    if (!user) {
      toast({
        title: "Please sign in",
        description: "You need to sign in to proceed with checkout",
        variant: "destructive",
      });
      return;
    }
    setShowAddressForm(true);
  };

  const handleAddressSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAddressErrors({});
    
    try {
      const validatedData = addressSchema.parse(addressData);
      setIsCheckingOut(true);
      
      // Save address to user profile
      const { error: profileError } = await supabase
        .from('profiles')
        .upsert({
          user_id: user!.id,
          full_name: validatedData.fullName,
          phone: validatedData.phone,
          address_line_1: validatedData.addressLine1,
          address_line_2: validatedData.addressLine2,
          city: validatedData.city,
          state: validatedData.state,
          postal_code: validatedData.postalCode,
        });

      if (profileError) {
        console.error('Profile update error:', profileError);
      }

      const orderId = `ORD-${Date.now()}`;
      
      await sendOrderEmail({
        customerName: validatedData.fullName,
        customerEmail: user!.email!,
        items: cartItems.map(item => ({
          name: item.name,
          price: item.price,
          quantity: item.quantity,
          color: item.color,
          size: item.size
        })),
        total,
        orderId,
        address: {
          fullName: validatedData.fullName,
          phone: validatedData.phone,
          addressLine1: validatedData.addressLine1,
          addressLine2: validatedData.addressLine2,
          city: validatedData.city,
          state: validatedData.state,
          postalCode: validatedData.postalCode,
        }
      });

      toast({
        title: "Order placed successfully!",
        description: "We've received your order and will process it shortly.",
      });

      // Clear cart after successful order
      clearCart();
      setShowAddressForm(false);
      setAddressData({
        fullName: "",
        phone: "",
        addressLine1: "",
        addressLine2: "",
        city: "",
        state: "",
        postalCode: "",
      });
    } catch (error) {
      if (error instanceof z.ZodError) {
        const fieldErrors: any = {};
        error.errors.forEach(err => {
          if (err.path) {
            fieldErrors[err.path[0]] = err.message;
          }
        });
        setAddressErrors(fieldErrors);
      } else {
        toast({
          title: "Order failed",
          description: "There was an error processing your order. Please try again.",
          variant: "destructive",
        });
      }
    } finally {
      setIsCheckingOut(false);
    }
  };

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center">
            <ShoppingBag className="h-24 w-24 text-muted-foreground mx-auto mb-6" />
            <h1 className="text-3xl font-bold text-foreground mb-4">Your cart is empty</h1>
            <p className="text-lg text-muted-foreground mb-8">
              Looks like you haven't added any items to your cart yet.
            </p>
            <Link to="/shop">
              <Button size="lg">Continue Shopping</Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (showAddressForm) {
    return (
      <div className="min-h-screen bg-background">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <h1 className="text-3xl font-bold text-foreground mb-8">Delivery Address</h1>
          
          <form onSubmit={handleAddressSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="fullName">Full Name *</Label>
                <Input
                  id="fullName"
                  value={addressData.fullName}
                  onChange={(e) => setAddressData(prev => ({ ...prev, fullName: e.target.value }))}
                  className={addressErrors.fullName ? "border-destructive" : ""}
                />
                {addressErrors.fullName && (
                  <p className="text-sm text-destructive mt-1">{addressErrors.fullName}</p>
                )}
              </div>
              
              <div>
                <Label htmlFor="phone">Phone Number *</Label>
                <Input
                  id="phone"
                  value={addressData.phone}
                  onChange={(e) => setAddressData(prev => ({ ...prev, phone: e.target.value }))}
                  className={addressErrors.phone ? "border-destructive" : ""}
                />
                {addressErrors.phone && (
                  <p className="text-sm text-destructive mt-1">{addressErrors.phone}</p>
                )}
              </div>
            </div>

            <div>
              <Label htmlFor="addressLine1">Address Line 1 *</Label>
              <Input
                id="addressLine1"
                value={addressData.addressLine1}
                onChange={(e) => setAddressData(prev => ({ ...prev, addressLine1: e.target.value }))}
                className={addressErrors.addressLine1 ? "border-destructive" : ""}
              />
              {addressErrors.addressLine1 && (
                <p className="text-sm text-destructive mt-1">{addressErrors.addressLine1}</p>
              )}
            </div>

            <div>
              <Label htmlFor="addressLine2">Address Line 2</Label>
              <Input
                id="addressLine2"
                value={addressData.addressLine2}
                onChange={(e) => setAddressData(prev => ({ ...prev, addressLine2: e.target.value }))}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <Label htmlFor="city">City *</Label>
                <Input
                  id="city"
                  value={addressData.city}
                  onChange={(e) => setAddressData(prev => ({ ...prev, city: e.target.value }))}
                  className={addressErrors.city ? "border-destructive" : ""}
                />
                {addressErrors.city && (
                  <p className="text-sm text-destructive mt-1">{addressErrors.city}</p>
                )}
              </div>
              
              <div>
                <Label htmlFor="state">State *</Label>
                <Input
                  id="state"
                  value={addressData.state}
                  onChange={(e) => setAddressData(prev => ({ ...prev, state: e.target.value }))}
                  className={addressErrors.state ? "border-destructive" : ""}
                />
                {addressErrors.state && (
                  <p className="text-sm text-destructive mt-1">{addressErrors.state}</p>
                )}
              </div>
              
              <div>
                <Label htmlFor="postalCode">Postal Code *</Label>
                <Input
                  id="postalCode"
                  value={addressData.postalCode}
                  onChange={(e) => setAddressData(prev => ({ ...prev, postalCode: e.target.value }))}
                  className={addressErrors.postalCode ? "border-destructive" : ""}
                />
                {addressErrors.postalCode && (
                  <p className="text-sm text-destructive mt-1">{addressErrors.postalCode}</p>
                )}
              </div>
            </div>

            <div className="border-t border-border pt-4">
              <div className="flex justify-between text-lg font-semibold mb-4">
                <span>Total: ₹{total}</span>
              </div>
              
              <div className="flex gap-4">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setShowAddressForm(false)}
                  className="flex-1"
                >
                  Back to Cart
                </Button>
                <Button
                  type="submit"
                  disabled={isCheckingOut}
                  className="flex-1"
                >
                  {isCheckingOut ? "Placing Order..." : "Place Order"}
                </Button>
              </div>
            </div>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl font-bold text-foreground mb-8">Shopping Cart</h1>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {cartItems.map((item) => (
              <div key={item.id} className="bg-card rounded-lg shadow-soft p-6">
                <div className="flex items-start space-x-4">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-24 h-24 object-cover rounded-lg bg-store-warm-gray"
                  />
                  <div className="flex-1">
                    <h3 className="font-semibold text-lg text-foreground mb-2">
                      {item.name}
                    </h3>
                    <div className="text-sm text-muted-foreground mb-2">
                      Color: {item.color} • Size: {item.size}
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className="text-lg font-semibold text-foreground">
                        ₹{item.price}
                      </span>
                      {item.originalPrice && (
                        <span className="text-sm text-muted-foreground line-through">
                          ₹{item.originalPrice}
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="flex flex-col items-end space-y-4">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => removeFromCart(item.id)}
                      className="text-red-500 hover:text-red-700 hover:bg-red-50"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                    <div className="flex items-center space-x-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      >
                        <Minus className="h-4 w-4" />
                      </Button>
                      <span className="w-8 text-center font-medium">
                        {item.quantity}
                      </span>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      >
                        <Plus className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
            
            <div className="text-center pt-4">
              <Link to="/shop">
                <Button variant="outline">Continue Shopping</Button>
              </Link>
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-card rounded-lg shadow-soft p-6 sticky top-24">
              <h2 className="text-xl font-semibold text-foreground mb-6">Order Summary</h2>
              
              <div className="space-y-4 mb-6">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span className="font-medium">₹{subtotal}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Shipping</span>
                  <span className="font-medium">
                    {shipping === 0 ? "Free" : `₹${shipping}`}
                  </span>
                </div>
                {shipping > 0 && (
                  <p className="text-sm text-muted-foreground">
                    Free shipping on orders over ₹2500
                  </p>
                )}
                <div className="border-t border-border pt-4">
                  <div className="flex justify-between text-lg font-semibold">
                    <span>Total</span>
                    <span>₹{total}</span>
                  </div>
                </div>
              </div>

              <Button 
                className="w-full mb-4" 
                size="lg"
                onClick={handleProceedToCheckout}
              >
                Proceed to Checkout
              </Button>
              
              <div className="text-center">
                <div className="flex items-center justify-center space-x-4 text-sm text-muted-foreground">
                  <span>🔒 Secure Checkout</span>
                  <span>📦 Free Returns</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;