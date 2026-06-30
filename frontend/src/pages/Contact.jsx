import { useState } from "react";
import { Mail, Instagram, Facebook, Youtube, MessageCircle, MapPin, Send } from "lucide-react";
import { toast } from "sonner";
import { BRAND } from "@/data/site";

const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitting(true);
    // Frontend-only — opens mail client with prefilled content
    const subject = encodeURIComponent(`New enquiry from ${form.name}`);
    const body = encodeURIComponent(`${form.message}\n\nFrom: ${form.name}\nEmail: ${form.email}`);
    window.location.href = `mailto:${BRAND.email}?subject=${subject}&body=${body}`;
    setTimeout(() => {
      setSubmitting(false);
      toast.success("Opening your mail client…", {
        description: "We'll get back to you within 24 hours.",
      });
      setForm({ name: "", email: "", message: "" });
    }, 600);
  };

  return (
    <div data-testid="contact-page">
      <section className="px-6 md:px-12 pt-16 md:pt-24 pb-12">
        <div className="max-w-4xl mx-auto text-center">
          <span className="text-xs uppercase tracking-[0.3em] text-[#E07A3C] font-medium">Contact</span>
          <h1 className="mt-4 font-heading text-5xl md:text-6xl font-light tracking-tight text-[#1F3D2F]">
            We&apos;d love to <span className="italic font-extralight">hear from you.</span>
          </h1>
          <p className="mt-6 text-lg text-[#1F3D2F]/75 leading-relaxed">
            Questions, feedback or just a hello — drop us a note and we&apos;ll get back within 24 hours.
          </p>
        </div>
      </section>

      <section className="px-6 md:px-12 pb-24">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-5 gap-10">
          {/* Form */}
          <form
            onSubmit={handleSubmit}
            data-testid="contact-form"
            className="lg:col-span-3 bg-white rounded-3xl p-8 md:p-10 soft-shadow"
          >
            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label className="text-sm font-medium text-[#1F3D2F]">Name</label>
                <input
                  required
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  data-testid="contact-input-name"
                  placeholder="Your name"
                  className="mt-2 w-full px-4 py-3 rounded-2xl bg-[#FAF5EC] border border-[#E8DFCB] focus:outline-none focus:ring-2 focus:ring-[#1F3D2F]/20 text-[#1F3D2F]"
                />
              </div>
              <div>
                <label className="text-sm font-medium text-[#1F3D2F]">Email</label>
                <input
                  required
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  data-testid="contact-input-email"
                  placeholder="you@email.com"
                  className="mt-2 w-full px-4 py-3 rounded-2xl bg-[#FAF5EC] border border-[#E8DFCB] focus:outline-none focus:ring-2 focus:ring-[#1F3D2F]/20 text-[#1F3D2F]"
                />
              </div>
            </div>
            <div className="mt-5">
              <label className="text-sm font-medium text-[#1F3D2F]">Message</label>
              <textarea
                required
                name="message"
                value={form.message}
                onChange={handleChange}
                data-testid="contact-input-message"
                rows={5}
                placeholder="How can we help?"
                className="mt-2 w-full px-4 py-3 rounded-2xl bg-[#FAF5EC] border border-[#E8DFCB] focus:outline-none focus:ring-2 focus:ring-[#1F3D2F]/20 text-[#1F3D2F] resize-none"
              />
            </div>
            <button
              type="submit"
              disabled={submitting}
              data-testid="contact-submit"
              className="mt-6 inline-flex items-center gap-2 bg-[#1F3D2F] text-[#FAF5EC] hover:bg-[#1F3D2F]/90 px-7 py-3.5 rounded-full text-base font-medium transition-colors disabled:opacity-60"
            >
              {submitting ? "Opening…" : (<>Send message <Send size={16} /></>)}
            </button>
          </form>

          {/* Info */}
          <aside className="lg:col-span-2 space-y-4">
            <a href={`mailto:${BRAND.email}`} data-testid="contact-card-email" className="block bg-white rounded-3xl p-6 soft-shadow soft-shadow-hover">
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-full bg-[#E8DFCB] flex items-center justify-center"><Mail size={18} className="text-[#1F3D2F]" /></div>
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-[#1F3D2F]/60">Email</p>
                  <p className="mt-1 font-medium text-[#1F3D2F]">{BRAND.email}</p>
                </div>
              </div>
            </a>
            <div className="bg-white rounded-3xl p-6 soft-shadow">
              <p className="text-xs uppercase tracking-[0.2em] text-[#1F3D2F]/60 mb-4">Follow us</p>
              <div className="flex flex-wrap gap-2">
                <a aria-label="Instagram" href={BRAND.social.instagram} target="_blank" rel="noreferrer" data-testid="contact-social-instagram" className="p-3 rounded-full bg-[#FAF5EC] hover:bg-[#E07A3C] hover:text-white transition-colors"><Instagram size={18} /></a>
                <a aria-label="Facebook" href={BRAND.social.facebook} target="_blank" rel="noreferrer" data-testid="contact-social-facebook" className="p-3 rounded-full bg-[#FAF5EC] hover:bg-[#E07A3C] hover:text-white transition-colors"><Facebook size={18} /></a>
                <a aria-label="YouTube" href={BRAND.social.youtube} target="_blank" rel="noreferrer" data-testid="contact-social-youtube" className="p-3 rounded-full bg-[#FAF5EC] hover:bg-[#E07A3C] hover:text-white transition-colors"><Youtube size={18} /></a>
                <a aria-label="WhatsApp" href={BRAND.social.whatsapp} target="_blank" rel="noreferrer" data-testid="contact-social-whatsapp" className="p-3 rounded-full bg-[#FAF5EC] hover:bg-[#E07A3C] hover:text-white transition-colors"><MessageCircle size={18} /></a>
              </div>
            </div>
            <div className="bg-white rounded-3xl overflow-hidden soft-shadow" data-testid="contact-map">
              <div className="p-6 flex items-center gap-3">
                <MapPin size={18} className="text-[#E07A3C]" />
                <div className="flex-1">
                  <p className="text-sm font-medium text-[#1F3D2F]">Pawmino HQ</p>
                  <p className="text-xs text-[#1F3D2F]/60">{BRAND.location.address}</p>
                </div>
                <a
                  href={BRAND.location.mapsShareUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid="contact-map-open"
                  className="text-xs font-medium text-[#E07A3C] hover:text-[#1F3D2F] transition-colors"
                >
                  Open ↗
                </a>
              </div>
              <iframe
                src={BRAND.location.mapsEmbedUrl}
                title="Pawmino HQ on Google Maps"
                width="100%"
                height="220"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full block border-0"
              />
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
};

export default Contact;
