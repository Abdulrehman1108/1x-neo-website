import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-black text-neutral-400 py-16 border-t border-white/10 w-full relative z-30">
      <div className="container mx-auto px-6 lg:px-8 max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand & Newsletter */}
          <div className="lg:col-span-1 flex flex-col justify-between">
            <div>
              <div className="text-white font-bold text-3xl tracking-widest mb-6">1X</div>
              <p className="text-sm mb-6 max-w-xs leading-relaxed">
                Experience NEO. Opt in to receive updates. Unsubscribe anytime.
              </p>
              <div className="relative group max-w-xs">
                <input 
                  type="email" 
                  placeholder="Email Address" 
                  className="w-full bg-transparent border-b border-white/20 pb-2 text-white outline-none focus:border-white transition-colors placeholder:text-neutral-600"
                />
                <button className="absolute right-0 bottom-2 text-white/50 group-hover:text-white transition-colors">
                   <ArrowRight size={20} />
                </button>
              </div>
            </div>
            <div className="mt-12 text-sm tracking-wide">
              1X &copy; 2026
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-white font-medium tracking-wider uppercase text-xs mb-6">Navigation</h4>
            <ul className="space-y-3 text-sm">
              <li><Link href="/neo" className="hover:text-white transition-colors">NEO</Link></li>
              <li><Link href="/careers" className="hover:text-white transition-colors">Careers</Link></li>
              <li><Link href="/ai" className="hover:text-white transition-colors">AI</Link></li>
              <li><Link href="/about" className="hover:text-white transition-colors">About</Link></li>
              <li><Link href="/discover" className="hover:text-white transition-colors">Stories</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">Robot Fleet</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">Logs</Link></li>
            </ul>
          </div>

          {/* Socials */}
          <div>
            <h4 className="text-white font-medium tracking-wider uppercase text-xs mb-6">Socials</h4>
            <ul className="space-y-3 text-sm">
              <li><a href="https://www.linkedin.com/company/1x-technologies" target="_blank" rel="noreferrer" className="hover:text-white transition-colors">LinkedIn</a></li>
              <li><a href="https://www.youtube.com/@1X-tech" target="_blank" rel="noreferrer" className="hover:text-white transition-colors">YouTube</a></li>
              <li><a href="https://www.instagram.com/1x.technologies/" target="_blank" rel="noreferrer" className="hover:text-white transition-colors">Instagram</a></li>
              <li><a href="https://www.tiktok.com/@1x.tech" target="_blank" rel="noreferrer" className="hover:text-white transition-colors">TikTok</a></li>
              <li><a href="https://x.com/1x_tech" target="_blank" rel="noreferrer" className="hover:text-white transition-colors">X (Twitter)</a></li>
            </ul>
          </div>

          {/* Legal & Support */}
          <div>
            <h4 className="text-white font-medium tracking-wider uppercase text-xs mb-6">Legal & Support</h4>
            <ul className="space-y-3 text-sm">
              <li><Link href="/terms-and-conditions" className="hover:text-white transition-colors">Terms of Use</Link></li>
              <li><Link href="/privacy-policy" className="hover:text-white transition-colors">Privacy & Cookies</Link></li>
              <li><Link href="/press" className="hover:text-white transition-colors">Press</Link></li>
              <li><Link href="/support" className="hover:text-white transition-colors">Support</Link></li>
              <li className="pt-4 mt-4 border-t border-white/10"><Link href="/get-updates" className="hover:text-white transition-colors">Get Updates</Link></li>
              <li><Link href="/investor-relations" className="hover:text-white transition-colors">Investor Relations</Link></li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
