import { Dumbbell, Instagram, Twitter, Facebook, Youtube } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-zinc-950 border-t border-zinc-900 pt-16 pb-8">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="md:col-span-1">
            <a href="#" className="flex items-center gap-2 group mb-6">
              <Dumbbell className="w-8 h-8 text-neon" />
              <span className="font-display text-2xl font-bold tracking-wider uppercase">
                Gym<span className="text-neon">Junkies</span>
              </span>
            </a>
            <p className="text-zinc-400 mb-6">
              The premier fitness destination for those who demand the best from themselves and their equipment.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 bg-zinc-900 flex items-center justify-center text-zinc-400 hover:text-neon hover:bg-zinc-800 transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-zinc-900 flex items-center justify-center text-zinc-400 hover:text-neon hover:bg-zinc-800 transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-zinc-900 flex items-center justify-center text-zinc-400 hover:text-neon hover:bg-zinc-800 transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-zinc-900 flex items-center justify-center text-zinc-400 hover:text-neon hover:bg-zinc-800 transition-colors">
                <Youtube className="w-5 h-5" />
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="font-bold uppercase tracking-wider mb-6 text-white">Quick Links</h4>
            <ul className="space-y-4">
              <li><a href="#home" className="text-zinc-400 hover:text-neon transition-colors">Home</a></li>
              <li><a href="#features" className="text-zinc-400 hover:text-neon transition-colors">Features</a></li>
              <li><a href="#classes" className="text-zinc-400 hover:text-neon transition-colors">Classes</a></li>
              <li><a href="#pricing" className="text-zinc-400 hover:text-neon transition-colors">Pricing</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold uppercase tracking-wider mb-6 text-white">Support</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-zinc-400 hover:text-neon transition-colors">FAQ</a></li>
              <li><a href="#" className="text-zinc-400 hover:text-neon transition-colors">Contact Us</a></li>
              <li><a href="#" className="text-zinc-400 hover:text-neon transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="text-zinc-400 hover:text-neon transition-colors">Terms of Service</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold uppercase tracking-wider mb-6 text-white">Newsletter</h4>
            <p className="text-zinc-400 mb-4">Subscribe to get fitness tips and exclusive offers.</p>
            <form className="flex">
              <input 
                type="email" 
                placeholder="Your email" 
                className="bg-zinc-900 border border-zinc-800 text-white px-4 py-2 w-full focus:outline-none focus:border-neon"
              />
              <button 
                type="submit"
                className="bg-neon text-zinc-950 px-4 py-2 font-bold uppercase text-sm hover:bg-neon-hover transition-colors"
              >
                Join
              </button>
            </form>
          </div>
        </div>
        
        <div className="border-t border-zinc-900 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-zinc-500 text-sm">
            &copy; {new Date().getFullYear()} GymJunkies. All rights reserved.
          </p>
          <p className="text-zinc-500 text-sm">
            Designed for peak performance.
          </p>
        </div>
      </div>
    </footer>
  );
}
