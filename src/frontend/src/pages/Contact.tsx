import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Facebook,
  Instagram,
  Mail,
  MessageSquare,
  Twitter,
  Youtube,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

export function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sending, setSending] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSending(true);
    setTimeout(() => {
      setSending(false);
      toast.success("Message sent! We'll get back to you soon.");
      setForm({ name: "", email: "", message: "" });
    }, 1000);
  }

  return (
    <main className="bg-background min-h-screen">
      <section
        className="py-12 relative overflow-hidden"
        style={{
          background:
            "radial-gradient(ellipse at 30% 50%, oklch(0.25 0.08 290 / 0.4) 0%, transparent 60%), linear-gradient(135deg, oklch(0.08 0.02 290) 0%, oklch(0.08 0.015 264) 100%)",
        }}
      >
        <div className="container mx-auto px-4 text-center">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-amber-400/10 border border-amber-400/20 mb-4">
            <MessageSquare className="w-7 h-7 text-amber-400" />
          </div>
          <h1 className="text-3xl font-display font-bold mb-2 text-foreground">
            Contact Us
          </h1>
          <p className="text-muted-foreground">
            Got a question or suggestion? We'd love to hear from you!
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4 py-12">
        <div className="max-w-2xl mx-auto">
          <div className="glass rounded-2xl p-8 mb-8" data-ocid="contact.panel">
            <div className="flex items-center gap-2 mb-6">
              <Mail className="w-5 h-5 text-amber-400" />
              <h2 className="text-xl font-display font-bold text-foreground">
                Send a Message
              </h2>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <Label htmlFor="name" className="text-foreground/80">
                  Your Name
                </Label>
                <Input
                  id="name"
                  value={form.name}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, name: e.target.value }))
                  }
                  placeholder="Rahul Sharma"
                  required
                  data-ocid="contact.name.input"
                  className="mt-1 bg-input border-border/50 focus:border-amber-400/50"
                />
              </div>
              <div>
                <Label htmlFor="email" className="text-foreground/80">
                  Email Address
                </Label>
                <Input
                  id="email"
                  type="email"
                  value={form.email}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, email: e.target.value }))
                  }
                  placeholder="rahul@example.com"
                  required
                  data-ocid="contact.email.input"
                  className="mt-1 bg-input border-border/50 focus:border-amber-400/50"
                />
              </div>
              <div>
                <Label htmlFor="message" className="text-foreground/80">
                  Message
                </Label>
                <Textarea
                  id="message"
                  value={form.message}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, message: e.target.value }))
                  }
                  placeholder="Tell us how we can help..."
                  rows={5}
                  required
                  data-ocid="contact.message.textarea"
                  className="mt-1 bg-input border-border/50 focus:border-amber-400/50"
                />
              </div>
              <Button
                type="submit"
                disabled={sending}
                data-ocid="contact.submit_button"
                className="w-full bg-amber-500 hover:bg-amber-400 text-black font-bold shadow-glow-sm hover:shadow-glow-md transition-all"
              >
                {sending ? "Sending..." : "Send Message"}
              </Button>
            </form>
          </div>

          <div className="text-center">
            <h3 className="font-semibold mb-4 text-muted-foreground">
              Or find us on social media
            </h3>
            <div className="flex justify-center gap-4">
              {[
                {
                  href: "https://facebook.com",
                  Icon: Facebook,
                  label: "Facebook",
                  color: "text-blue-400",
                },
                {
                  href: "https://twitter.com",
                  Icon: Twitter,
                  label: "Twitter",
                  color: "text-sky-400",
                },
                {
                  href: "https://instagram.com",
                  Icon: Instagram,
                  label: "Instagram",
                  color: "text-pink-400",
                },
                {
                  href: "https://youtube.com",
                  Icon: Youtube,
                  label: "YouTube",
                  color: "text-red-400",
                },
              ].map(({ href, Icon, label, color }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  className={`flex items-center gap-1.5 text-sm ${color} hover:opacity-80 transition-opacity`}
                >
                  <Icon className="w-4 h-4" />
                  {label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
