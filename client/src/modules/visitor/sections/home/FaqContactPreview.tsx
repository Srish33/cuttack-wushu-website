import { Link } from 'react-router-dom';
import { VisitorContentState } from '../../components/VisitorContentState';
import { useAsyncData } from '../../hooks/useAsyncData';
import { listFaqs } from '../../services/faqsService';
import type { HomeFaqBandContent } from '../../types/content';

export function FaqContactPreview({ content }: { content: HomeFaqBandContent }) {
  const state = useAsyncData(listFaqs);
  return (
    <section
      id="faqs"
      className="scroll-mt-24 bg-gradient-to-br from-deep-gradient-from via-deep-gradient-via to-deep-gradient-to px-6 py-section-y text-white"
    >
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[1.5fr_1fr]">
        <div>
          <h2 className="font-headline text-display-lg-mobile uppercase md:text-display-lg">
            {content.heading}
          </h2>
          <p className="mt-2 max-w-xl text-body-md text-pale">{content.text}</p>
          <VisitorContentState state={state}>
            {(faqs) => (
              <div className="mt-6">
                {faqs.slice(0, 5).map((faq) => (
                  <details key={faq.question} className="border-b border-darkline">
                    <summary className="flex cursor-pointer items-center justify-between gap-4 py-4 font-title text-title-md marker:text-gold">
                      {faq.question}
                    </summary>
                    <p className="max-w-2xl pb-4 text-body-md text-pale">{faq.answer}</p>
                  </details>
                ))}
              </div>
            )}
          </VisitorContentState>
          <Link
            to={content.linkHref}
            className="mt-5 inline-block font-label text-label-md text-amber underline"
          >
            {content.linkLabel}
          </Link>
        </div>
        <div className="h-fit rounded border border-raised bg-medal-surface p-6">
          <h3 className="font-headline text-headline-md uppercase">{content.cardTitle}</h3>
          <p className="mt-3 text-body-md text-muted-on-dark">{content.cardText}</p>
          <Link
            to={content.cardLinkHref}
            className="mt-5 inline-block rounded bg-gold px-5 py-2.5 font-label text-label-lg text-navy transition-colors hover:bg-amber"
          >
            {content.cardLinkLabel}
          </Link>
        </div>
      </div>
    </section>
  );
}
