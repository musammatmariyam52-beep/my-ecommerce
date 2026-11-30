import Link from "next/link";
import AccountSidebar from "@/components/account/AccountSidebar";
import ProfileForm from "@/components/account/ProfileForm";

export default function AccountPage() {
  return (
    <section className="mx-auto w-full max-w-[1170px] px-4 pb-20 pt-16 sm:pb-28 lg:pb-36">
      {/* Breadcrumb + Welcome */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
        <nav className="text-black/50">
          <Link href="/" className="hover:text-black">
            Home
          </Link>
          <span className="mx-3">/</span>
          <span className="text-black">My Account</span>
        </nav>

        {/* REDUX: pore logged in user er name ekhane dekhabe */}
        <p>
          Welcome! <span className="text-[#DB4444]">Md Rimel</span>
        </p>
      </div>

      {/* Sidebar + Form*/}
      <div className="mt-20 grid gap-10 lg:grid-cols-[260px_1fr] lg:gap-16">
        <AccountSidebar />
        <ProfileForm />
      </div> 
    </section>
  );
}