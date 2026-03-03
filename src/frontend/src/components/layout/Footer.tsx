import { Link } from "@tanstack/react-router";
import { Zap } from "lucide-react";
import { SiFacebook, SiInstagram, SiTelegram, SiX } from "react-icons/si";

export default function Footer() {
  const year = new Date().getFullYear();
  const hostname = encodeURIComponent(
    typeof window !== "undefined" ? window.location.hostname : "",
  );

  const companyLinks = [
    { label: "About Us", to: "/" },
    { label: "How It Works", to: "/" },
    { label: "Careers", to: "/" },
    { label: "Blog", to: "/" },
  ];

  const serviceLinks = [
    { label: "Browse Tasks", to: "/tasks" },
    { label: "Post a Task", to: "/admin" },
    { label: "Referral Program", to: "/referral" },
    { label: "Wallet & Payouts", to: "/wallet" },
  ];

  const supportLinks = [
    { label: "Help Center", to: "/" },
    { label: "Privacy Policy", to: "/" },
    { label: "Terms of Service", to: "/" },
    { label: "Contact Support", to: "/" },
  ];

  return (
    <footer className="bg-[#09080f] border-t border-white/10 text-white/70">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg brand-gradient">
                <Zap className="h-4 w-4 text-white" />
              </div>
              <span className="font-display font-bold text-xl text-white">
                Task<span className="brand-gradient-text">Visit</span>
              </span>
            </div>
            <p className="text-sm leading-relaxed mb-6">
              The fastest-growing micro-job platform. Turn small tasks into real
              earnings. Join 7,300+ active workers today.
            </p>
            <div className="flex items-center gap-3">
              {[
                { Icon: SiX, label: "X" },
                { Icon: SiFacebook, label: "Facebook" },
                { Icon: SiInstagram, label: "Instagram" },
                { Icon: SiTelegram, label: "Telegram" },
              ].map(({ Icon, label }) => (
                <a
                  key={label}
                  href="https://caffeine.ai"
                  aria-label={label}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-8 w-8 items-center justify-center rounded-md bg-white/10 hover:bg-white/20 transition-colors"
                >
                  <Icon className="h-3.5 w-3.5 text-white" />
                </a>
              ))}
            </div>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-semibold text-white mb-4 text-sm uppercase tracking-wider">
              Company
            </h4>
            <ul className="space-y-2.5">
              {companyLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    className="text-sm hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold text-white mb-4 text-sm uppercase tracking-wider">
              Services
            </h4>
            <ul className="space-y-2.5">
              {serviceLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    className="text-sm hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="font-semibold text-white mb-4 text-sm uppercase tracking-wider">
              Official Support
            </h4>
            <ul className="space-y-2.5">
              {supportLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    className="text-sm hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-white/40">
            © {year} TaskVisit. All rights reserved.
          </p>
          <p className="text-sm text-white/40">
            Built with ❤️ using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${hostname}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/60 hover:text-white transition-colors underline underline-offset-2"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
