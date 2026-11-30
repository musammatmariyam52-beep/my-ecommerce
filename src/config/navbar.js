// Navbar-er link gulo
export const navLinks = [
  { name: "Home", href: "/" },
  { name: "Contact", href: "/contact" },
  { name: "About", href: "/about" },
  { name: "Sign Up", href: "/signup" },
];

// User (manush) icon shudhu ei page gulo-te dekhabe
export const userIconPages = [ "/about","/contact","/products","/shop" , "/wishlist", "/cart"];

export function showUserIcon(pathname) {
  return userIconPages.some(
    (page) => pathname === page || pathname.startsWith(`${page}/`)
  );
}