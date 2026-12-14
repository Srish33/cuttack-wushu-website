import { Link } from 'react-router-dom';

const explore: [string, string][] = [
  ['Home', '/'],
  ['About', '/about'],
  ['Dojos', '/dojos'],
  ['Achievements', '/achievements'],
  ['News', '/news'],
  ['Events', '/events'],
  ['Gallery', '/gallery'],
  ['FAQs', '/faqs'],
];

export function PublicFooter() {
  return (
    <footer className="bg-gradient-to-br from-navy via-raised to-night text-white dark:from-dark-background-secondary dark:via-navy dark:to-night">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <img
            src="/assets/images/logo/cdwa-crest-logo.webp"
            width={96}
            height={96}
            alt="CDWA crest"
            className="h-12 w-12 rounded-full bg-white object-cover"
          />
          <h2 className="mt-4 font-headline text-headline-md uppercase">
            Cuttack District Wushu Association
          </h2>
          <p className="mt-3 text-body-md text-pale">Promoting Wushu in Cuttack, Odisha.</p>
        </div>
        <div>
          <h3 className="font-label text-label-md uppercase tracking-widest text-amber">Explore</h3>
          <ul className="mt-4 grid grid-cols-2 gap-3">
            {explore.map(([label, href]) => (
              <li key={href}>
                <Link className="text-body-md text-pale hover:text-white" to={href}>
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="font-label text-label-md uppercase tracking-widest text-amber">
            Get in touch
          </h3>
          <Link to="/contact" className="mt-4 inline-block text-body-md text-pale hover:text-white">
            Contact the Association →
          </Link>
          <a
            href="tel:+918908517326"
            className="mt-3 block text-body-md text-pale hover:text-white"
          >
            +91 89085 17326
          </a>
          <a
            href="mailto:prasadnayak2941@gmail.com"
            className="mt-2 block break-all text-body-md text-pale hover:text-white"
          >
            prasadnayak2941@gmail.com
          </a>
        </div>
        <div>
          <h3 className="font-label text-label-md uppercase tracking-widest text-amber">
            Social media
          </h3>
          <p className="mt-4 text-body-md text-pale">
            Verified social links will be published here.
          </p>
        </div>
      </div>
      <div className="border-t border-darkline px-6 py-5 text-center text-body-md text-pale">
        © {new Date().getFullYear()} Cuttack District Wushu Association. All rights reserved.
      </div>
    </footer>
  );
}
