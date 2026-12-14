import Image from "next/image";

// Sign Up ar Log In duto page-er ekoi layout
export default function AuthLayout({ children }) {
  return (
    <main className="grid lg:grid-cols-[56fr_44fr] pt-[65px] pb-[146px]">
      <div className="relative hidden min-h-[780px] lg:block">
        <Image
          src="/Images/signup-image.jpg"
          alt="Shopping cart with a phone and shopping bags"
          fill
           sizes="(max-width: 768px) 100vw, 50vw"
          priority
          className="object-cover"
        />
      </div>

      <div className="flex items-center justify-center px-4 py-16">
        {children}
      </div>
    </main>
  );
}