"use client";

import Link from "next/link";
import Image from "next/image";
import {
  Facebook,
  Instagram,
  Twitter,
  Youtube,
  Linkedin,
  CreditCard,
  Lock,
} from "lucide-react";

const footerLinks = {
  featuredProducts: {
    title: "Featured Products",
    links: [
      { title: "Best Sellers", href: "#" },
      { title: "NEW Arrivals", href: "#" },
      { title: "Winter Collection", href: "#" },
      { title: "End of Season Sale", href: "#" },
      { title: "Sarees", href: "#" },
      { title: "Suits", href: "#" },
      { title: "Indo Western", href: "#" },
      { title: "Wedding Glamour", href: "#" },
      { title: "Accessories", href: "#" },
      { title: "One of a Kind", href: "#" },
    ],
  },
  usefulLinks: {
    title: "Useful Links",
    links: [
      { title: "Our Story", href: "#" },
      { title: "Contact Us", href: "#" },
      { title: "Blog", href: "#" },
      { title: "Wholesale", href: "#" },
      { title: "Rewards Programme", href: "#" },
    ],
  },
  myAccount: {
    title: "My Account",
    links: [
      { title: "My Account", href: "#" },
      { title: "Rewards", href: "#" },
      { title: "Track Order", href: "#" },
      { title: "Return & Exchange", href: "#" },
    ],
  },
  policies: {
    title: "Policies",
    links: [
      { title: "Shipping", href: "#" },
      { title: "Terms", href: "#" },
      { title: "Return/Replace", href: "#" },
      { title: "Refund", href: "#" },
      { title: "Privacy", href: "#" },
      { title: "FAQs", href: "#" },
    ],
  },
};

const sareesByFabric = [
  "Satin",
  "Chiffon",
  "Organza",
  "Georgette",
  "Net",
  "Silk",
  "Cotton",
  "Banarasi",
  "Viscose Blend",
];

const sareesByTechnique = [
  "Ombre",
  "Prints",
  "Sequins",
  "Embroidered",
  "Plain",
  "Border",
  "Digital Print",
];

const quickShopLinks = [
  "Party Wear Sarees",
  "Wedding Sarees",
  "Festive Sarees",
  "Casual Sarees",
  "Office Wear",
];

export default function Footer() {
  return (
    <footer className="bg-white border-t">
      {/* Main Footer */}
      <div className="container mx-auto px-4 py-12 md:py-16">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8">
          {/* Featured Products */}
          <div>
            <h3 className="font-semibold text-sm mb-4 uppercase tracking-wide">
              {footerLinks.featuredProducts.title}
            </h3>
            <ul className="space-y-2">
              {footerLinks.featuredProducts.links.map((link) => (
                <li key={link.title}>
                  <Link
                    href={link.href}
                    className="text-sm text-gray-600 hover:text-black transition-colors"
                  >
                    {link.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Useful Links */}
          <div>
            <h3 className="font-semibold text-sm mb-4 uppercase tracking-wide">
              {footerLinks.usefulLinks.title}
            </h3>
            <ul className="space-y-2">
              {footerLinks.usefulLinks.links.map((link) => (
                <li key={link.title}>
                  <Link
                    href={link.href}
                    className="text-sm text-gray-600 hover:text-black transition-colors"
                  >
                    {link.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* My Account */}
          <div>
            <h3 className="font-semibold text-sm mb-4 uppercase tracking-wide">
              {footerLinks.myAccount.title}
            </h3>
            <ul className="space-y-2">
              {footerLinks.myAccount.links.map((link) => (
                <li key={link.title}>
                  <Link
                    href={link.href}
                    className="text-sm text-gray-600 hover:text-black transition-colors"
                  >
                    {link.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Policies */}
          <div>
            <h3 className="font-semibold text-sm mb-4 uppercase tracking-wide">
              {footerLinks.policies.title}
            </h3>
            <ul className="space-y-2">
              {footerLinks.policies.links.map((link) => (
                <li key={link.title}>
                  <Link
                    href={link.href}
                    className="text-sm text-gray-600 hover:text-black transition-colors"
                  >
                    {link.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Brand Info */}
          <div className="col-span-2 md:col-span-3 lg:col-span-1">
            <Image
              src="/reshmi-pallu-logo.svg"
              alt="Reshmi Pallu"
              width={120}
              height={32}
              className="h-8 w-auto mb-4"
            />
            <p className="text-sm text-gray-600 leading-relaxed mb-4">
              <strong>A Reshmi Pallu BRAND</strong>
              <br />
              Reshmi Pallu Retail Private Limited
              <br />
              Country Of Origin: India
              <br />
              <br />
              Second Floor, D-194, Okhla Industrial Area Phase 1, New Delhi -
              110020
              <br />
              <br />
              E-Mail: hello@reshmipallu.com
              <br />
              <br />
              <em className="text-xs">
                All prices are MRPs inclusive of taxes.
              </em>
            </p>

            {/* App Download */}
            <div className="mt-6">
              <p className="text-sm font-semibold mb-3">Download Our App</p>
              <div className="flex gap-2">
                <Link
                  href="#"
                  className="block bg-black text-white px-4 py-2 rounded-lg text-xs hover:bg-gray-800 transition-colors"
                >
                  <span className="flex items-center gap-2">
                    <svg
                      className="w-5 h-5"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                    >
                      <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
                    </svg>
                    App Store
                  </span>
                </Link>
                <Link
                  href="#"
                  className="block bg-black text-white px-4 py-2 rounded-lg text-xs hover:bg-gray-800 transition-colors"
                >
                  <span className="flex items-center gap-2">
                    <svg
                      className="w-5 h-5"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                    >
                      <path d="M3 20.5v-17c0-.59.34-1.11.84-1.35L13.69 12l-9.85 9.85c-.5-.24-.84-.76-.84-1.35m13.81-5.38L6.05 21.34l8.49-8.49 2.27 2.27m3.35-4.31c.34.27.56.69.56 1.19s-.22.92-.56 1.19l-2.29 1.32-2.5-2.5 2.5-2.5 2.29 1.3M6.05 2.66l10.76 6.22-2.27 2.27-8.49-8.49z" />
                    </svg>
                    Play Store
                  </span>
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Payment & Social */}
        <div className="mt-12 pt-8 border-t border-gray-200">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            {/* Safe Payments */}
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <Lock className="w-4 h-4" />
                <span>Safe & Secure Payments</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-10 h-6 bg-gray-100 rounded flex items-center justify-center">
                  <CreditCard className="w-5 h-3 text-gray-600" />
                </div>
                <div className="w-10 h-6 bg-blue-900 rounded flex items-center justify-center text-white text-[8px] font-bold">
                  VISA
                </div>
                <div className="w-10 h-6 bg-red-500 rounded flex items-center justify-center text-white text-[8px] font-bold">
                  MC
                </div>
                <div className="w-10 h-6 bg-green-600 rounded flex items-center justify-center text-white text-[8px] font-bold">
                  UPI
                </div>
                <div className="w-10 h-6 bg-purple-600 rounded flex items-center justify-center text-white text-[8px] font-bold">
                  PhonePe
                </div>
                <div className="w-10 h-6 bg-blue-500 rounded flex items-center justify-center text-white text-[8px] font-bold">
                  Paytm
                </div>
              </div>
            </div>

            {/* Social Icons */}
            <div className="flex items-center gap-1">
              <span className="text-sm text-gray-600 mr-2">Follow Us:</span>
              <Link
                href="#"
                className="p-2 hover:bg-gray-100 rounded-full transition-colors"
              >
                <Facebook className="w-5 h-5" />
              </Link>
              <Link
                href="#"
                className="p-2 hover:bg-gray-100 rounded-full transition-colors"
              >
                <Instagram className="w-5 h-5" />
              </Link>
              <Link
                href="#"
                className="p-2 hover:bg-gray-100 rounded-full transition-colors"
              >
                <Twitter className="w-5 h-5" />
              </Link>
              <Link
                href="#"
                className="p-2 hover:bg-gray-100 rounded-full transition-colors"
              >
                <Youtube className="w-5 h-5" />
              </Link>
              <Link
                href="#"
                className="p-2 hover:bg-gray-100 rounded-full transition-colors"
              >
                <Linkedin className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Secondary Footer */}
      <div className="bg-gray-50 py-6">
        <div className="container mx-auto px-4">
          {/* Quick Links */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wide mb-2">
                Sarees by Fabric
              </h4>
              <div className="flex flex-wrap gap-2">
                {sareesByFabric.map((fabric) => (
                  <Link
                    key={fabric}
                    href="#"
                    className="text-xs text-gray-500 hover:text-black transition-colors"
                  >
                    {fabric}
                    {sareesByFabric.indexOf(fabric) < sareesByFabric.length - 1
                      ? ","
                      : ""}
                  </Link>
                ))}
              </div>
            </div>
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wide mb-2">
                Sarees by Techniques
              </h4>
              <div className="flex flex-wrap gap-2">
                {sareesByTechnique.map((technique) => (
                  <Link
                    key={technique}
                    href="#"
                    className="text-xs text-gray-500 hover:text-black transition-colors"
                  >
                    {technique}
                    {sareesByTechnique.indexOf(technique) <
                    sareesByTechnique.length - 1
                      ? ","
                      : ""}
                  </Link>
                ))}
              </div>
            </div>
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wide mb-2">
                Quick Shop
              </h4>
              <div className="flex flex-wrap gap-2">
                {quickShopLinks.map((link) => (
                  <Link
                    key={link}
                    href="#"
                    className="text-xs text-gray-500 hover:text-black transition-colors"
                  >
                    {link}
                    {quickShopLinks.indexOf(link) < quickShopLinks.length - 1
                      ? ","
                      : ""}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Copyright */}
          <div className="text-center text-xs text-gray-500 pt-4 border-t border-gray-200">
            ©2026 Reshmi Pallu Retail Private Limited. All Rights Reserved.
          </div>
        </div>
      </div>
    </footer>
  );
}
