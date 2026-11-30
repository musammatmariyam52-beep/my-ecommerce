import Link from 'next/link'
const NotFound = () => {
  return (
    <div>
         <section className="mx-auto w-full max-w-292.5 px-4 pb-20 pt-16 sm:pb-28 lg:pb-36">
      {/* Breadcrumb */}
      <nav className="text-sm text-black/50">
        <Link href="/" className="hover:text-black">
          Home
        </Link>
        <span className="mx-3">/</span>
        <span className="text-black">404 Error</span>
      </nav>

      {/* Content */}
      <div className="mt-24 flex flex-col items-center text-center sm:mt-32 lg:mt-40">
        <h1 className="text-5xl font-medium tracking-wide text-black sm:text-7xl lg:text-[110px] lg:leading-[1.15]">
          404 Not Found
        </h1>

        <p className="mt-8 text-base text-black sm:mt-10">
          Your visited page not found. You may go home page.
        </p>

        <Link
          href="/"
          className="mt-12 rounded bg-[#DB4444] px-12 py-4 text-base font-medium text-white transition hover:bg-[#c23a3a] sm:mt-20"
        >
          Back to home page
        </Link>
      </div>
    </section>
  

    </div>
  )
}

export default NotFound
