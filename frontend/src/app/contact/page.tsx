"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Send, MessageSquare, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";

export default function ContactPage() {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      toast.success("Message sent! Our support tribe will reach out within 24 hours.");
      setFormData({ name: "", email: "", subject: "", message: "" });
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-background pb-20">
      <section className="bg-gradient-to-b from-primary/10 via-background to-background py-16 text-center">
        <div className="mx-auto max-w-4xl px-4">
          <h1 className="font-display text-4xl font-black uppercase tracking-tight sm:text-6xl">
            Get In Touch
          </h1>
          <p className="mt-2 text-muted-foreground text-lg">
            Have questions about your order, sizing, or custom drops? We&apos;re here for you.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-8"
          >
            <div>
              <h2 className="font-display text-2xl font-bold uppercase">Contact Information</h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Reach out via email or phone, or visit our flagship studio.
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex items-start gap-4 rounded-2xl border border-border bg-card p-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-bold text-sm">Customer Support Email</h3>
                  <p className="text-sm text-muted-foreground">support@boizclothing.com</p>
                  <p className="text-xs text-muted-foreground">Mon-Sat (10:00 AM - 7:00 PM IST)</p>
                </div>
              </div>

              <div className="flex items-start gap-4 rounded-2xl border border-border bg-card p-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-bold text-sm">Phone Support</h3>
                  <p className="text-sm text-muted-foreground">+91 98765 43210</p>
                  <p className="text-xs text-muted-foreground">WhatsApp & Calls</p>
                </div>
              </div>

              <div className="flex items-start gap-4 rounded-2xl border border-border bg-card p-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-bold text-sm">Flagship Studio</h3>
                  <p className="text-sm text-muted-foreground">
                    BOIZ HQ, Street Culture Arcade, Cyber City, Gurugram, India
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 rounded-2xl border border-border bg-card p-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Clock className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-bold text-sm">Response Time</h3>
                  <p className="text-sm text-muted-foreground">
                    We reply to all inquiries within 24 business hours.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="rounded-3xl border border-border/60 bg-card p-8 shadow-xl"
          >
            <h2 className="font-display text-2xl font-bold uppercase mb-6">Send Us A Message</h2>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="text-xs font-bold uppercase text-muted-foreground">Your Name</label>
                <Input
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g. Alex Sharma"
                  required
                  className="mt-1"
                />
              </div>

              <div>
                <label className="text-xs font-bold uppercase text-muted-foreground">Email Address</label>
                <Input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="alex@example.com"
                  required
                  className="mt-1"
                />
              </div>

              <div>
                <label className="text-xs font-bold uppercase text-muted-foreground">Subject</label>
                <Input
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  placeholder="Order Inquiry / Sizing Help"
                  required
                  className="mt-1"
                />
              </div>

              <div>
                <label className="text-xs font-bold uppercase text-muted-foreground">Message</label>
                <textarea
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  rows={4}
                  placeholder="How can we help your tribe fit?"
                  required
                  className="mt-1 w-full rounded-2xl border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              <Button type="submit" size="lg" disabled={loading} className="w-full gap-2 rounded-full font-bold uppercase">
                {loading ? "Sending..." : "Send Message"} <Send className="h-4 w-4" />
              </Button>
            </form>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
