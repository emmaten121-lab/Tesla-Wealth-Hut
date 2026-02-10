import { Link } from "wouter";
import { Twitter, Facebook, Instagram, Linkedin, Lock } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-200 py-12 border-t border-slate-800">
      <div className="container px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div className="col-span-1 md:col-span-1">
            <Link href="/" className="flex items-center space-x-2 font-bold text-xl tracking-tight mb-4">
              <span className="text-primary text-2xl">⚡</span>
              <span className="text-white">Tesla King</span>
            </Link>
            <p className="text-slate-400 text-sm leading-relaxed">
              Grow your wealth with future investments powered by Tesla technology. Secure, transparent, and fast payouts.
            </p>
          </div>
          
          <div>
            <h4 className="font-bold text-white mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li><a href="/" className="hover:text-primary transition-colors">Home</a></li>
              <li><a href="/#about" className="hover:text-primary transition-colors">About Us</a></li>
              <li><a href="/#plans" className="hover:text-primary transition-colors">Investment Plans</a></li>
              <li><a href="/#contact" className="hover:text-primary transition-colors">Contact Support</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold text-white mb-4">Contact Info</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li>futureinvestments39@gmail.com</li>
              <li>1 Tesla Road, Austin, TX 78725</li>
              <li>+1 (888) 518-3752</li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold text-white mb-4">Leadership</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li className="font-medium text-white">CEO: ELON MUSK</li>
              <li className="font-medium text-white">DIRECTOR: MARK TARRY</li>
            </ul>
            <div className="flex space-x-4 mt-4">
              <a href="#" className="text-slate-400 hover:text-white transition-colors"><Twitter className="h-5 w-5" /></a>
              <a href="#" className="text-slate-400 hover:text-white transition-colors"><Facebook className="h-5 w-5" /></a>
              <a href="#" className="text-slate-400 hover:text-white transition-colors"><Instagram className="h-5 w-5" /></a>
              <a href="#" className="text-slate-400 hover:text-white transition-colors"><Linkedin className="h-5 w-5" /></a>
            </div>
          </div>
        </div>
        
        <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center text-xs text-slate-500">
          <p>© {new Date().getFullYear()} Tesla King Investments. All rights reserved.</p>
          <div className="flex items-center gap-4 mt-4 md:mt-0">
            <p>Designed by emmatechpro1 group</p>
            {/* Secret Admin Button */}
            <Link href="/admin">
              <button className="opacity-10 hover:opacity-100 transition-opacity p-1">
                <Lock className="h-3 w-3" />
              </button>
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
