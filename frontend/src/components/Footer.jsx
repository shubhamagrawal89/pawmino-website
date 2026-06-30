import { Link } from "react-router-dom";
import { Instagram, Facebook, Youtube, MessageCircle, Mail, ArrowUpRight } from "lucide-react";
import { BRAND, NAV, MARKETPLACES } from "@/data/site";
import { AmazonMark, FlipkartMark } from "@/components/BrandMarks";

const Footer = () => {
  return (
    <footer data-testid="site-footer" className="bg-[#1F3D2F] text-[#FAF5EC] mt-24">
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-20 grid grid-cols-1 md:grid-cols-12 gap-12">
        <div className="md:col-span-4">
          <div className="bg-[#FAF5EC] inline-flex rounded-2xl p-3">
            <img src={BRAND.logo} alt="Pawmino" className="h-9 w-auto" />
          </div>
          <p className="mt-6 text-[#FAF5EC]/80 max-w-sm leading-relaxed">
            Premium pet accessories thoughtfully designed for happier pets and happier pet parents.
          </p>
          <a
            href={`mailto:${BRAND.email}`}
            data-testid="footer-email"
            className="mt-6 inline-flex items-center gap-2 text-[#FAF5EC]/90 hover:text-[#E07A3C] transition-colors"
          >
            <Mail size={16} /> {BRAND.email}
          </a>
        </div>

        <div className="md:col-span-3">
          <h4 className="text-sm uppercase tracking-[0.2em] text-[#FAF5EC]/60 mb-5">Quick Links</h4>
          <ul className="space-y-3">
            {NAV.map((item) => (
              <li key={item.to}>
                <Link
                  to={item.to}
                  data-testid={`footer-link-${item.label.toLowerCase().replace(/\s+/g, "-")}`}
                  className="text-[#FAF5EC]/85 hover:text-[#E07A3C] transition-colors"
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link to="/blog" data-testid="footer-link-blog" className="text-[#FAF5EC]/85 hover:text-[#E07A3C] transition-colors">
                Blog
              </Link>
            </li>
          </ul>
        </div>

        <div className="md:col-span-3">
          <h4 className="text-sm uppercase tracking-[0.2em] text-[#FAF5EC]/60 mb-5">Shop On</h4>
          <ul className="space-y-3">
            <li>
              <a
                href={MARKETPLACES.amazon}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="footer-shop-amazon"
                className="inline-flex items-center gap-2 text-[#FAF5EC]/85 hover:text-[#FF9900] transition-colors group"
              >
                <AmazonMark size={18} /> Amazon
                <ArrowUpRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
              </a>
            </li>
            <li>
              <a
                href={MARKETPLACES.flipkart}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="footer-shop-flipkart"
                className="inline-flex items-center gap-2 text-[#FAF5EC]/85 hover:text-[#2874F0] transition-colors group"
              >
                <FlipkartMark size={18} /> Flipkart
                <ArrowUpRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
              </a>
            </li>
            <li className="text-[#FAF5EC]/45">Blinkit · Coming Soon</li>
            <li className="text-[#FAF5EC]/45">Swiggy Instamart · Coming Soon</li>
          </ul>

          <h4 className="text-sm uppercase tracking-[0.2em] text-[#FAF5EC]/60 mt-8 mb-4">Policies</h4>
          <ul className="space-y-2.5 text-[#FAF5EC]/85">
            <li><a href="#" data-testid="footer-policy-privacy" className="hover:text-[#E07A3C] transition-colors">Privacy Policy</a></li>
            <li><a href="#" data-testid="footer-policy-terms" className="hover:text-[#E07A3C] transition-colors">Terms</a></li>
            <li><a href="#" data-testid="footer-policy-returns" className="hover:text-[#E07A3C] transition-colors">Returns</a></li>
          </ul>
        </div>

        <div className="md:col-span-2">
          <h4 className="text-sm uppercase tracking-[0.2em] text-[#FAF5EC]/60 mb-5">Follow</h4>
          <div className="flex flex-wrap gap-3">
            <a aria-label="Instagram" href={BRAND.social.instagram} target="_blank" rel="noreferrer" data-testid="footer-social-instagram" className="p-2.5 rounded-full bg-[#FAF5EC]/10 hover:bg-[#E07A3C] hover:text-white transition-colors"><Instagram size={18} /></a>
            <a aria-label="Facebook" href={BRAND.social.facebook} target="_blank" rel="noreferrer" data-testid="footer-social-facebook" className="p-2.5 rounded-full bg-[#FAF5EC]/10 hover:bg-[#E07A3C] hover:text-white transition-colors"><Facebook size={18} /></a>
            <a aria-label="YouTube" href={BRAND.social.youtube} target="_blank" rel="noreferrer" data-testid="footer-social-youtube" className="p-2.5 rounded-full bg-[#FAF5EC]/10 hover:bg-[#E07A3C] hover:text-white transition-colors"><Youtube size={18} /></a>
            <a aria-label="WhatsApp" href={BRAND.social.whatsapp} target="_blank" rel="noreferrer" data-testid="footer-social-whatsapp" className="p-2.5 rounded-full bg-[#FAF5EC]/10 hover:bg-[#E07A3C] hover:text-white transition-colors"><MessageCircle size={18} /></a>
          </div>
        </div>
      </div>

      <div className="border-t border-[#FAF5EC]/10">
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-6 flex flex-col md:flex-row items-center justify-between gap-3 text-sm text-[#FAF5EC]/60">
          <p>© {new Date().getFullYear()} Pawmino. All rights reserved.</p>
          <p>{BRAND.tagline}</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
