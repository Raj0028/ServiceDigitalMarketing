import { Link } from "wouter";
import logoUrl from "@assets/SDM logo B - Copy_1759514183341.png";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-navy text-white py-12 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div className="md:col-span-2">
            <img src={logoUrl} alt="Service Digital Marketing" className="h-10 mb-4 brightness-0 invert" />
            <p className="text-white/80 text-sm mb-4">
              Expert paid advertising services delivering measurable results across all major platforms since 2017.
            </p>
            <div className="text-sm text-white/60">
              8+ Years of Excellence | Global Reach | Data-Driven Results
            </div>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Quick Links</h3>
            <div className="space-y-2 text-sm">
              <Link href="/#about">
                <span className="text-white/80 hover:text-white cursor-pointer block" data-testid="link-footer-about">About Us</span>
              </Link>
              <Link href="/#contact">
                <span className="text-white/80 hover:text-white cursor-pointer block" data-testid="link-footer-contact">Get Started</span>
              </Link>
            </div>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Platforms</h3>
            <div className="space-y-2 text-sm text-white/80">
              <div>Facebook Ads</div>
              <div>Instagram Ads</div>
              <div>Google Ads</div>
              <div>LinkedIn Ads</div>
            </div>
          </div>
        </div>

        <div className="border-t border-white/20 pt-8 text-center text-sm text-white/60">
          <p>© {currentYear} Service Digital Marketing. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
