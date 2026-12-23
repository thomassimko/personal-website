import Link from 'next/link';

import { Meta } from '../layout/Meta';

const Custom404 = () => (
  <>
    <Meta
      title="Page not found — Thomas Simko"
      description="The page you were looking for could not be found on thomassimko.com."
    />
    <main className="flex h-screen flex-col justify-center px-5 text-center">
      <div>
        <div
          aria-hidden
          className="watermark mb-6 text-[25vw] text-gray-500 sm:text-[220px]"
        >
          404
        </div>
        <h1 className="mb-8 text-2xl font-light sm:text-4xl">
          Sorry, we couldn&apos;t find what you&apos;re looking for
        </h1>
        <Link
          href="/"
          className="rounded-lg bg-primary-hover px-6 py-3.5 font-semibold text-white hover:bg-primary-dark"
        >
          Home
        </Link>
      </div>
    </main>
  </>
);

export default Custom404;
