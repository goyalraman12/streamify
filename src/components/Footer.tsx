import { Facebook, Twitter, Instagram, Youtube } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="bg-background border-t border-border mt-20 px-4 md:px-12 lg:px-16 py-12">
      <div className="max-w-7xl mx-auto">
        {/* Social Links */}
        <div className="flex gap-6 mb-8">
          <a
            href="#"
            aria-label="Facebook"
            className="text-muted-foreground hover:text-foreground transition-colors"
          >
            <Facebook className="w-6 h-6" />
          </a>
          <a
            href="#"
            aria-label="Twitter"
            className="text-muted-foreground hover:text-foreground transition-colors"
          >
            <Twitter className="w-6 h-6" />
          </a>
          <a
            href="#"
            aria-label="Instagram"
            className="text-muted-foreground hover:text-foreground transition-colors"
          >
            <Instagram className="w-6 h-6" />
          </a>
          <a
            href="#"
            aria-label="YouTube"
            className="text-muted-foreground hover:text-foreground transition-colors"
          >
            <Youtube className="w-6 h-6" />
          </a>
        </div>

        {/* Links Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
          <div className="space-y-3">
            <a href="#" className="block text-sm text-muted-foreground hover:text-foreground transition-colors">
              Audio Description
            </a>
            <a href="#" className="block text-sm text-muted-foreground hover:text-foreground transition-colors">
              Help Center
            </a>
            <a href="#" className="block text-sm text-muted-foreground hover:text-foreground transition-colors">
              Gift Cards
            </a>
            <a href="#" className="block text-sm text-muted-foreground hover:text-foreground transition-colors">
              Media Center
            </a>
          </div>
          <div className="space-y-3">
            <a href="#" className="block text-sm text-muted-foreground hover:text-foreground transition-colors">
              Investor Relations
            </a>
            <a href="#" className="block text-sm text-muted-foreground hover:text-foreground transition-colors">
              Jobs
            </a>
            <a href="#" className="block text-sm text-muted-foreground hover:text-foreground transition-colors">
              Terms of Use
            </a>
            <a href="#" className="block text-sm text-muted-foreground hover:text-foreground transition-colors">
              Privacy
            </a>
          </div>
          <div className="space-y-3">
            <a href="#" className="block text-sm text-muted-foreground hover:text-foreground transition-colors">
              Legal Notices
            </a>
            <a href="#" className="block text-sm text-muted-foreground hover:text-foreground transition-colors">
              Cookie Preferences
            </a>
            <a href="#" className="block text-sm text-muted-foreground hover:text-foreground transition-colors">
              Corporate Information
            </a>
            <a href="#" className="block text-sm text-muted-foreground hover:text-foreground transition-colors">
              Contact Us
            </a>
          </div>
          <div className="space-y-3">
            <a href="#" className="block text-sm text-muted-foreground hover:text-foreground transition-colors">
              Account
            </a>
            <a href="#" className="block text-sm text-muted-foreground hover:text-foreground transition-colors">
              Redeem Gift Cards
            </a>
            <a href="#" className="block text-sm text-muted-foreground hover:text-foreground transition-colors">
              Ways to Watch
            </a>
            <a href="#" className="block text-sm text-muted-foreground hover:text-foreground transition-colors">
              Speed Test
            </a>
          </div>
        </div>

        {/* Copyright */}
        <div className="text-sm text-muted-foreground">
          <p>&copy; 2024 Streamify. All rights reserved.</p>
          <p className="mt-2">
            This is a demo streaming platform. All content is fictional and for demonstration purposes only.
          </p>
        </div>
      </div>
    </footer>
  );
};
