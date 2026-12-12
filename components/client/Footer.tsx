import Link from "next/link";
import { ShieldCheck, Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-line bg-footer text-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-4">
          {/* Brand */}
          <div className="md:col-span-1">
            <Link href="/" className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand text-white">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <span className="text-lg font-bold tracking-tight">
                Caregiver<span className="text-indigo-400">NG</span>
              </span>
            </Link>
            <p className="mt-3 text-sm leading-relaxed text-zinc-400">
              Connecting Nigerian households with verified, trustworthy domestic
              staff and house managers.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
              Platform
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-zinc-300">
              <li>
                <Link href="/candidates" className="hover:text-white">
                  Find Domestic Staff
                </Link>
              </li>
              <li>
                <Link href="/register/job-seeker" className="hover:text-white">
                  Register as a Job Seeker
                </Link>
              </li>
              <li>
                <Link href="/register/employer" className="hover:text-white">
                  Employer Job Posting
                </Link>
              </li>
              <li>
                <Link href="/how-it-works" className="hover:text-white">
                  How It Works
                </Link>
              </li>
            </ul>
          </div>

          {/* Company & Legal */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
              Company & Legal
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-zinc-300">
              <li>
                <Link href="/about" className="hover:text-white">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="hover:text-white">
                  Privacy Notice
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-white">
                  Terms of Use
                </Link>
              </li>
              <li>
                <Link href="/admin/login" className="text-indigo-400 hover:text-indigo-300">
                  Admin Portal
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
              Contact Details
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-zinc-300">
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-indigo-400" />
                <span>hello@caregiver.ng</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 text-indigo-400" />
                <span>+234 800 227 3448</span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-indigo-400" />
                <span>Victoria Island, Lagos & Wuse II, Abuja</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-zinc-800 pt-6 text-xs text-zinc-500 sm:flex-row">
          <p>© 2026 CaregiverNG. All rights reserved.</p>
          <p>Built with privacy-first identity verification standards.</p>
        </div>
      </div>
    </footer>
  );
}
