import { useState } from "react";
import {
  Search,
  ShoppingCart,
  Upload,
  Package,
  Clock,
  ChevronRight,
  ArrowLeft,
  Plus,
  Minus,
  MapPin,
  Truck,
  Filter,
  Heart,
  Star,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { BottomNavigation } from "@/components/BottomNavigation";
import { Link, useNavigate } from "react-router-dom";

const categories = [
  "All",
  "Prescription",
  "Pain Relief",
  "Cold & Flu",
  "Vitamins",
  "First Aid",
  "Maternal Care",
];

const medicines = [
  {
    id: 1,
    name: "Paracetamol 500mg",
    description: "Pain reliever and fever reducer",
    price: 5000,
    originalPrice: 6000,
    inStock: true,
    category: "Pain Relief",
    rating: 4.8,
    requiresPrescription: false,
  },
  {
    id: 2,
    name: "Amoxicillin 500mg",
    description: "Antibiotic for bacterial infections",
    price: 15000,
    originalPrice: null,
    inStock: true,
    category: "Prescription",
    rating: 4.9,
    requiresPrescription: true,
  },
  {
    id: 3,
    name: "Vitamin C 1000mg",
    description: "Immune system support",
    price: 25000,
    originalPrice: 30000,
    inStock: true,
    category: "Vitamins",
    rating: 4.7,
    requiresPrescription: false,
  },
  {
    id: 4,
    name: "Ibuprofen 400mg",
    description: "Anti-inflammatory pain relief",
    price: 8000,
    originalPrice: null,
    inStock: false,
    category: "Pain Relief",
    rating: 4.6,
    requiresPrescription: false,
  },
  {
    id: 5,
    name: "Prenatal Vitamins",
    description: "Complete prenatal supplement",
    price: 45000,
    originalPrice: 50000,
    inStock: true,
    category: "Maternal Care",
    rating: 4.9,
    requiresPrescription: false,
  },
];

const activeOrders = [
  {
    id: "ORD-12345",
    items: 3,
    total: 45000,
    status: "In Transit",
    eta: "Today, 4:00 PM",
  },
];

const nearbyPharmacies = [
  { name: "City Pharmacy", distance: "0.5 km", rating: 4.8 },
  { name: "MediCare Drugs", distance: "1.2 km", rating: 4.6 },
];

export default function Pharmacy() {
  const [activeTab, setActiveTab] = useState("pharmacy");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [cart, setCart] = useState<{ [key: number]: number }>({});
  const navigate = useNavigate();

  const filteredMedicines = medicines.filter((med) => {
    const matchesCategory = selectedCategory === "All" || med.category === selectedCategory;
    const matchesSearch = med.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const cartCount = Object.values(cart).reduce((a, b) => a + b, 0);
  const cartTotal = Object.entries(cart).reduce((total, [id, qty]) => {
    const med = medicines.find((m) => m.id === Number(id));
    return total + (med?.price || 0) * qty;
  }, 0);

  const updateCart = (id: number, delta: number) => {
    setCart((prev) => {
      const newQty = (prev[id] || 0) + delta;
      if (newQty <= 0) {
        const { [id]: _, ...rest } = prev;
        return rest;
      }
      return { ...prev, [id]: newQty };
    });
  };

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Header */}
      <header className="bg-card border-b border-border sticky top-0 z-10">
        <div className="max-w-2xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-4">
              <Link to="/home">
                <button className="w-10 h-10 rounded-full bg-muted flex items-center justify-center">
                  <ArrowLeft className="w-5 h-5 text-foreground" />
                </button>
              </Link>
              <h1 className="text-xl font-bold text-foreground">ePharmacy</h1>
            </div>
            <button className="relative w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
              <ShoppingCart className="w-5 h-5 text-primary" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-destructive text-destructive-foreground text-xs font-bold rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>
          </div>

          {/* Search */}
          <div className="relative mb-4">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search medicines..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full h-12 pl-12 pr-12 rounded-xl bg-muted text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            />
            <button className="absolute right-4 top-1/2 -translate-y-1/2">
              <Filter className="w-5 h-5 text-muted-foreground" />
            </button>
          </div>

          {/* Categories */}
          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                  selectedCategory === cat
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted text-muted-foreground hover:bg-muted/80"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </header>

      <main className="px-4 py-6 max-w-2xl mx-auto space-y-6">
        {/* Upload Prescription */}
        <button className="w-full bg-gradient-to-r from-primary/10 to-secondary/10 border-2 border-dashed border-primary/30 rounded-xl p-4 flex items-center gap-4 hover:border-primary/50 transition-colors">
          <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
            <Upload className="w-6 h-6 text-primary" />
          </div>
          <div className="text-left">
            <div className="font-medium text-foreground">Upload Prescription</div>
            <div className="text-sm text-muted-foreground">Get medicines delivered to your door</div>
          </div>
          <ChevronRight className="w-5 h-5 text-muted-foreground ml-auto" />
        </button>

        {/* Active Order */}
        {activeOrders.length > 0 && (
          <div className="space-y-3">
            <h2 className="font-semibold text-foreground">Active Order</h2>
            {activeOrders.map((order) => (
              <div key={order.id} className="bg-card rounded-xl p-4 border border-border">
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <span className="text-sm font-medium text-foreground">{order.id}</span>
                    <span className="text-sm text-muted-foreground"> • {order.items} items</span>
                  </div>
                  <span className="px-2 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium">
                    {order.status}
                  </span>
                </div>
                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <Truck className="w-4 h-4" /> ETA: {order.eta}
                  </span>
                </div>
                <Button variant="outline" size="sm" className="w-full mt-3">
                  Track Order
                </Button>
              </div>
            ))}
          </div>
        )}

        {/* Nearby Pharmacies */}
        <div className="space-y-3">
          <h2 className="font-semibold text-foreground">Nearby Pharmacies</h2>
          <div className="flex gap-3 overflow-x-auto pb-2">
            {nearbyPharmacies.map((pharmacy) => (
              <div key={pharmacy.name} className="bg-card rounded-xl p-3 border border-border min-w-[160px]">
                <div className="font-medium text-foreground text-sm">{pharmacy.name}</div>
                <div className="flex items-center gap-2 mt-1 text-xs text-muted-foreground">
                  <MapPin className="w-3 h-3" /> {pharmacy.distance}
                  <Star className="w-3 h-3 text-amber-500 ml-2" /> {pharmacy.rating}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Medicines List */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="font-semibold text-foreground">Medicines</h2>
            <span className="text-sm text-muted-foreground">{filteredMedicines.length} items</span>
          </div>

          <div className="grid gap-4">
            {filteredMedicines.map((med) => (
              <div key={med.id} className="bg-card rounded-xl p-4 border border-border">
                <div className="flex gap-4">
                  {/* Image Placeholder */}
                  <div className="w-20 h-20 rounded-xl bg-gradient-to-br from-primary/10 to-secondary/10 flex items-center justify-center shrink-0">
                    <Package className="w-8 h-8 text-primary/50" />
                  </div>

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="font-medium text-foreground">{med.name}</h3>
                        <p className="text-sm text-muted-foreground line-clamp-1">{med.description}</p>
                      </div>
                      <button className="text-muted-foreground hover:text-destructive">
                        <Heart className="w-5 h-5" />
                      </button>
                    </div>

                    {med.requiresPrescription && (
                      <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-600 text-xs font-medium mt-1">
                        Prescription Required
                      </span>
                    )}

                    <div className="flex items-center justify-between mt-3">
                      <div>
                        <span className="text-lg font-bold text-foreground">
                          UGX {med.price.toLocaleString()}
                        </span>
                        {med.originalPrice && (
                          <span className="text-sm text-muted-foreground line-through ml-2">
                            UGX {med.originalPrice.toLocaleString()}
                          </span>
                        )}
                      </div>

                      {med.inStock ? (
                        cart[med.id] ? (
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => updateCart(med.id, -1)}
                              className="w-8 h-8 rounded-full bg-muted flex items-center justify-center"
                            >
                              <Minus className="w-4 h-4" />
                            </button>
                            <span className="w-8 text-center font-medium">{cart[med.id]}</span>
                            <button
                              onClick={() => updateCart(med.id, 1)}
                              className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center"
                            >
                              <Plus className="w-4 h-4" />
                            </button>
                          </div>
                        ) : (
                          <Button size="sm" onClick={() => updateCart(med.id, 1)}>
                            Add to Cart
                          </Button>
                        )
                      ) : (
                        <span className="text-sm text-muted-foreground">Out of Stock</span>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>

      {/* Cart Summary */}
      {cartCount > 0 && (
        <div className="fixed bottom-20 left-0 right-0 px-4 z-10">
          <div className="max-w-2xl mx-auto bg-primary text-primary-foreground rounded-xl p-4 flex items-center justify-between shadow-lg">
            <div>
              <div className="font-semibold">{cartCount} items in cart</div>
              <div className="text-sm text-primary-foreground/80">
                UGX {cartTotal.toLocaleString()}
              </div>
            </div>
            <Button variant="secondary" className="bg-white text-primary hover:bg-white/90">
              Checkout
            </Button>
          </div>
        </div>
      )}

      <BottomNavigation activeTab={activeTab} onTabChange={(tab) => {
        setActiveTab(tab);
        if (tab === "home") navigate("/home");
        else if (tab !== "pharmacy") navigate(`/${tab}`);
      }} />
    </div>
  );
}
