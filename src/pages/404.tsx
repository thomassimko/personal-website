import Link from 'next/link';

const Custom404 = () => (
  <div className="flex h-screen flex-col justify-center px-5 text-center">
    <div>
      <h1 className="watermark mb-6 text-[25vw] text-gray-700 sm:text-[220px]">
        404
      </h1>
      <h2 className="mb-8 text-2xl font-light sm:text-4xl">
        Sorry, we couldn&apos;t find what you&apos;re looking for
      </h2>
      <Link
        href="/"
        className="rounded-lg bg-primary-base px-6 py-3.5 font-semibold text-white hover:bg-primary-hover"
      >
        Home
      </Link>
    </div>
  </div>
);

export default Custom404;
