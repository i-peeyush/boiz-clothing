"use client";

import { motion } from "framer-motion";
import { MapPin, Clock, Phone, Navigation } from "lucide-react";
import { Button } from "@/components/ui/button";

const stores = [
  {
    city: "Gurugram",
    name: "BOIZ Flagship Arcade",
    address: "Shop 104, Ground Floor, Street Culture Arcade, DLF Cyber City, Phase 2, Gurugram, Haryana 122002",
    hours: "Mon - Sun: 11:00 AM - 9:30 PM",
    phone: "+91 98765 43210",
    image: "https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?w=800&auto=format&fit=crop&q=80",
  },
  {
    city: "Mumbai",
    name: "BOIZ Pop-Up Studio",
    address: "Building 4, Bandra West, Linking Road, Mumbai, Maharashtra 400050",
    hours: "Mon - Sun: 11:00 AM - 10:00 PM",
    phone: "+91 98765 43211",
    image: "https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?w=800&auto=format&fit=crop&q=80",
  },
  {
    city: "Bengaluru",
    name: "BOIZ Tribe Hub",
    address: "100 Feet Road, Indiranagar, Bengaluru, Karnataka 560038",
    hours: "Mon - Sun: 10:30 AM - 9:00 PM",
    phone: "+91 98765 43212",
    image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&auto=format&fit=crop&q=80",
  },
];

export default function StoreLocatorPage() {
  return (
    <div className="min-h-screen bg-background pb-20">
      <section className="bg-gradient-to-b from-primary/10 via-background to-background py-16 text-center">
        <div className="mx-auto max-w-4xl px-4">
          <h1 className="font-display text-4xl font-black uppercase tracking-tight sm:text-6xl">
            Store Locator
          </h1>
          <p className="mt-2 text-muted-foreground text-lg">
            Experience our oversized fits and exclusive offline drops in person.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {stores.map((store, i) => (
            <motion.div
              key={store.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="group overflow-hidden rounded-3xl border border-border bg-card transition-all hover:shadow-xl"
            >
              <div className="relative h-48 w-full overflow-hidden">
                <img
                  src={store.image}
                  alt={store.name}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <span className="absolute top-4 left-4 rounded-full bg-primary px-3 py-1 text-xs font-bold text-primary-foreground uppercase">
                  {store.city}
                </span>
              </div>

              <div className="p-6 space-y-4">
                <h2 className="font-display text-xl font-bold uppercase">{store.name}</h2>

                <div className="space-y-2 text-sm text-muted-foreground">
                  <div className="flex items-start gap-2">
                    <MapPin className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                    <span>{store.address}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-primary shrink-0" />
                    <span>{store.hours}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Phone className="h-4 w-4 text-primary shrink-0" />
                    <span>{store.phone}</span>
                  </div>
                </div>

                <a
                  href={`https://maps.google.com/?q=${encodeURIComponent(store.address)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block pt-2"
                >
                  <Button variant="outline" className="w-full gap-2 rounded-full font-bold uppercase">
                    Get Directions <Navigation className="h-4 w-4" />
                  </Button>
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
