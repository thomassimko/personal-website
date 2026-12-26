import { Meta } from '../layout/Meta';
import { ButtonLink } from '../templates/ButtonLink';
import { Main } from '../templates/Main';

const Custom404 = () => (
  <Main
    chrome={false}
    meta={
      <Meta
        title="Page not found — Thomas Simko"
        description="The page you were looking for could not be found on thomassimko.com."
      />
    }
  >
    <main className="flex h-screen flex-col justify-center px-5 text-center">
      <div>
        <div aria-hidden className="watermark watermark-404 mb-6 text-faint">
          404
        </div>
        <h1 className="mb-8 text-2xl font-light sm:text-4xl">
          Sorry, we couldn&apos;t find what you&apos;re looking for
        </h1>
        <ButtonLink href="/">Home</ButtonLink>
      </div>
    </main>
  </Main>
);

export default Custom404;
