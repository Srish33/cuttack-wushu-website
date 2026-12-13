import { Link } from 'react-router-dom';
import { EmptyState } from '../../../shared/components/EmptyState';
import { PageIntro } from '../../../shared/components/PageIntro';

export default function NotFoundPage() {
  return (
    <main>
      <PageIntro
        eyebrow="404"
        title="Page not found"
        description="The page you requested is not part of the public website."
        dark
      />
      <section className="mx-auto max-w-5xl px-6 py-section-y">
        <EmptyState
          title="This page is unavailable"
          message="Check the address or return to the home page."
        />
        <div className="mt-6 text-center">
          <Link
            to="/"
            className="font-label text-label-md uppercase text-light-accent-label underline dark:text-dark-accent-label"
          >
            Return to home
          </Link>
        </div>
      </section>
    </main>
  );
}
