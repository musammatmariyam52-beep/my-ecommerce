"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const menu = [
  {
    title: "Manage My Account",
    links: [
      { label: "My Profile", href: "/account" },
      { label: "Address Book", href: "/account/address" },
      { label: "My Payment Options", href: "/account/payment" },
    ],
  },
  {
    title: "My Orders",
    links: [
      { label: "My Returns", href: "/account/returns" },
      { label: "My Cancellations", href: "/account/cancellations" },
    ],
  },
  {
    title: "My WishList",
    links: [],
  },
];

export default function AccountSidebar() {
  const pathname = usePathname();

  return (
    <aside className="flex flex-col gap-6">
      {menu.map((group) => (
        <div key={group.title}>
          <h3 className="text-base font-medium text-black">{group.title}</h3>

          {group.links.length > 0 && (
            <ul className="ml-8 mt-4 flex flex-col gap-3">
              {group.links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className={`text-base transition hover:text-[#DB4444] ${
                      pathname === link.href ? "text-[#DB4444]" : "text-black/50"
                    }`}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      ))}
    </aside>
  );
}