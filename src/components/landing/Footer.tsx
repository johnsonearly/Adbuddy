import { Send, Mail } from "lucide-react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-foreground text-background py-12 px-4 sm:px-6 lg:px-8">
      <div className="container-narrow">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Logo and info */}
          <div className="text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start gap-2 mb-4">
              <div className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center">
                <Send className="w-5 h-5 text-primary-foreground" />
              </div>
              <span className="text-2xl font-bold">AdBuddy</span>
            </div>
            <p className="text-background/60 text-sm max-w-xs">
              The smart way to monetize and advertise on Telegram in Nigeria.
            </p>
          </div>

          {/* Links */}
          <div className="flex flex-col sm:flex-row items-center gap-6 text-sm">
            <a
              href="#"
              className="flex items-center gap-2 text-background/70 hover:text-background transition-colors"
            >
              
              <Send className="w-4 h-4" />
           <Link to = "https://t.me/adbuddy_bot">   Telegram Bot</Link>
            </a>
            <a
              href="mailto:innovationteams24@gmail.com"
              className="flex items-center gap-2 text-background/70 hover:text-background transition-colors"
            >
              <Mail className="w-4 h-4" />
              innovationteams24@gmail.com
            </a>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-background/10 mt-8 pt-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-background/50">
            <p>© 2025 AdBuddy. All rights reserved.</p>
            <p className="text-center sm:text-right max-w-md">
              AdBuddy is not affiliated with Telegram. Please adhere to Telegram's advertising policies and community guidelines when using our platform.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
