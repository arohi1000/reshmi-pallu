"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Menu,
  X,
  User,
  Search,
  ShoppingBag,
  ChevronDown,
  ChevronRight,
} from "lucide-react";
import { navigationData, NavItem, NavCategory } from "@/data/navigation";

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [expandedItems, setExpandedItems] = useState<string[]>([]);

  const toggleExpanded = (title: string) => {
    setExpandedItems((prev) =>
      prev.includes(title)
        ? prev.filter((item) => item !== title)
        : [...prev, title]
    );
  };

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm">
      {/* Main Header */}
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Left - Mobile Menu Button */}
          <button
            className="lg:hidden p-2 -ml-2"
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Open menu"
          >
            <Menu className="w-6 h-6" />
          </button>

          {/* Center - Logo */}
          <Link
            href="/"
            className="absolute left-1/2 transform -translate-x-1/2 lg:static lg:transform-none"
          >
            <Image
              src="/reshmi-pallu-logo.svg"
              alt="Reshmi Pallu"
              width={140}
              height={80}
              className="h-14 md:h-20 w-[140px]"
              priority
            />
          </Link>

          {/* Right - Icons */}
          <div className="flex items-center gap-2 md:gap-4">
            <button className="p-2 hover:bg-gray-100 rounded-full transition-colors">
              <User className="w-5 h-5" />
            </button>
            <button className="p-2 hover:bg-gray-100 rounded-full transition-colors">
              <Search className="w-5 h-5" />
            </button>
            <button className="p-2 hover:bg-gray-100 rounded-full transition-colors relative">
              <ShoppingBag className="w-5 h-5" />
              <span className="absolute -top-1 -right-1 bg-black text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                0
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Desktop Navigation */}
      <nav className="hidden lg:block border-t border-gray-100">
        <div className="container mx-auto px-4">
          <ul className="flex items-center justify-center gap-1">
            {navigationData.map((item) => (
              <NavMenuItem key={item.title} item={item} />
            ))}
          </ul>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-50 lg:hidden"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}

      {/* Mobile Drawer */}
      <div
        className={`fixed top-0 left-0 h-full w-80 max-w-[85vw] bg-white z-50 transform transition-transform duration-300 lg:hidden overflow-y-auto ${
          mobileMenuOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between p-4 border-b">
          <Image
            src="/reshmi-pallu-logo.svg"
            alt="Reshmi Pallu"
            width={120}
            height={32}
            className="h-7 w-auto"
          />
          <button
            onClick={() => setMobileMenuOpen(false)}
            className="p-2 hover:bg-gray-100 rounded-full"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <nav className="py-4">
          {navigationData.map((item) => (
            <MobileNavItem
              key={item.title}
              item={item}
              expanded={expandedItems.includes(item.title)}
              onToggle={() => toggleExpanded(item.title)}
            />
          ))}
        </nav>
      </div>
    </header>
  );
}

function NavMenuItem({ item }: { item: NavItem }) {
  const hasChildren = item.children && item.children.length > 0;

  return (
    <li className="nav-item relative group">
      <Link
        href={item.href}
        className={`flex items-center gap-1 px-3 py-4 text-sm font-medium transition-colors hover:text-gray-600 ${
          item.highlight ? "text-red-600 font-bold" : ""
        }`}
      >
        {item.title}
        {item.badge && (
          <span className="bg-red-500 text-white text-[10px] px-1.5 py-0.5 rounded-full ml-1">
            {item.badge}
          </span>
        )}
        {hasChildren && <ChevronDown className="w-3 h-3" />}
      </Link>

      {hasChildren && <MegaMenu categories={item.children!} />}
    </li>
  );
}

function MegaMenu({ categories }: { categories: NavCategory[] }) {
  return (
    <div className="mega-menu absolute top-full left-1/2 transform -translate-x-1/2 bg-white shadow-lg border-t min-w-[500px] p-6">
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {categories.map((category) => (
          <div key={category.title}>
            <h3 className="font-semibold text-sm mb-3 text-gray-900 uppercase tracking-wide">
              {category.title}
            </h3>
            <ul className="space-y-2">
              {category.items.map((subItem) => (
                <li key={subItem.title}>
                  <Link
                    href={subItem.href}
                    className="text-sm text-gray-600 hover:text-black transition-colors"
                  >
                    {subItem.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}

function MobileNavItem({
  item,
  expanded,
  onToggle,
}: {
  item: NavItem;
  expanded: boolean;
  onToggle: () => void;
}) {
  const hasChildren = item.children && item.children.length > 0;

  return (
    <div className="border-b border-gray-100">
      <div className="flex items-center justify-between">
        <Link
          href={item.href}
          className={`flex-1 px-4 py-3 text-sm font-medium ${
            item.highlight ? "text-red-600 font-bold" : ""
          }`}
        >
          {item.title}
          {item.badge && (
            <span className="bg-red-500 text-white text-[10px] px-1.5 py-0.5 rounded-full ml-2">
              {item.badge}
            </span>
          )}
        </Link>
        {hasChildren && (
          <button onClick={onToggle} className="p-4">
            <ChevronRight
              className={`w-4 h-4 transition-transform ${
                expanded ? "rotate-90" : ""
              }`}
            />
          </button>
        )}
      </div>

      {hasChildren && expanded && (
        <div className="bg-gray-50 py-2">
          {item.children!.map((category) => (
            <div key={category.title} className="px-4 py-2">
              <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">
                {category.title}
              </h4>
              <ul className="space-y-1">
                {category.items.map((subItem) => (
                  <li key={subItem.title}>
                    <Link
                      href={subItem.href}
                      className="block py-1 text-sm text-gray-700 hover:text-black"
                    >
                      {subItem.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
