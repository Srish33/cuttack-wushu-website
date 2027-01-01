import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { describe, expect, it, vi } from 'vitest';
import { listAchievements } from '../services/achievementsService';
import { listDojos } from '../services/dojosService';
import { EventsCalendar } from '../components/EventsCalendar';
import { filterDojos } from './filterDojos';
import { calculateMedalStats } from './medalStats';
import {
  FORM_FIELD_LIMITS,
  validateDojoEnquiry,
  validateEnquiry,
  validateQuestion,
} from './validateForms';
import { submitEnquiry } from '../services/siteContentService';
import type { Achievement } from '../types/content';

vi.mock('../services/siteContentService', async (importOriginal) => {
  const actual = await importOriginal<typeof import('../services/siteContentService')>();
  return { ...actual, submitEnquiry: vi.fn(async () => undefined) };
});

const submitEnquiryMock = vi.mocked(submitEnquiry);

describe('Visitor search, record calculations, calendar, and form validation', () => {
  it('filters dojo listings by search text and location', async () => {
    const dojos = await listDojos();
    const results = filterDojos(dojos, 'pumas', 'Cuttack');
    expect(results.map((dojo) => dojo.slug)).toEqual(['pumas-cuttack']);
    expect(filterDojos(dojos, 'no match', 'all')).toEqual([]);
  });

  it('updates the directory from visitor search and location controls', async () => {
    const user = userEvent.setup();
    const { default: DojosPage } = await import('../pages/DojosPage');
    render(
      <MemoryRouter>
        <DojosPage />
      </MemoryRouter>,
    );
    expect(await screen.findByRole('heading', { name: 'Pumas Cuttack' })).toBeInTheDocument();
    await user.type(screen.getByRole('textbox', { name: 'Search dojos' }), 'not listed');
    expect(await screen.findByText('No matching dojos')).toBeInTheDocument();
    expect(screen.queryByText(/coach|instructor/i)).not.toBeInTheDocument();
  });

  it('calculates medal totals from verified records instead of hard-coded figures', async () => {
    const record = (slug: string, medal: Achievement['medal']): Achievement => ({
      slug,
      title: slug,
      year: '2025',
      image: '',
      description: '',
      discipline: 'Unspecified',
      medal,
    });
    const records = [
      record('gold-result', 'gold'),
      record('silver-result', 'silver'),
      record('bronze-result', 'bronze'),
      record('unconfirmed-result', null),
    ];
    expect(calculateMedalStats(records)).toEqual({ gold: 1, silver: 1, bronze: 1, total: 3 });
    expect(calculateMedalStats(await listAchievements())).toEqual({
      gold: 0,
      silver: 0,
      bronze: 0,
      total: 0,
    });
  });

  it('selects a calendar date and reports it to the event list', async () => {
    const user = userEvent.setup();
    const onSelect = vi.fn();
    render(<EventsCalendar events={[]} onSelect={onSelect} />);
    const now = new Date();
    const nextMonth = new Date(now.getFullYear(), now.getMonth() + 1, 1);

    await user.click(screen.getByRole('button', { name: 'Select day 1' }));
    expect(onSelect).toHaveBeenCalledOnce();
    expect(onSelect).toHaveBeenLastCalledWith(expect.stringMatching(/^\d{4}-\d{2}-01$/));
    await user.click(screen.getByRole('button', { name: 'Next month' }));
    expect(screen.getByRole('heading', { level: 2 })).toHaveTextContent(
      new Intl.DateTimeFormat('en', { month: 'long', year: 'numeric' }).format(nextMonth),
    );
  });

  it('validates required fields and accepts valid enquiry and FAQ values', () => {
    expect(validateEnquiry({ name: ' ', email: 'bad', message: 'short' })).toEqual({
      name: 'Enter your name.',
      email: 'Enter a valid email address.',
      phone: 'Enter your phone number.',
      message: 'Please provide at least 10 characters.',
    });
    expect(
      validateEnquiry({
        name: 'Visitor',
        email: 'visitor@example.com',
        phone: '9000000006',
        message: 'I would like to know more.',
      }),
    ).toEqual({});
    expect(
      validateEnquiry({
        name: 'Visitor',
        email: 'visitor@example.com',
        phone: '12345',
        message: 'I would like to know more.',
      }),
    ).toEqual({ phone: 'Enter a valid mobile number.' });
    expect(
      validateQuestion({ name: 'A', email: 'visitor@example.com', question: 'Short' }),
    ).toEqual({
      name: 'Enter your name.',
      question: 'Please provide at least 10 characters.',
    });
  });

  it('accepts inputs at the maximum field lengths and rejects inputs over the limits', () => {
    expect(FORM_FIELD_LIMITS).toEqual({
      name: 100,
      email: 254,
      phone: 20,
      message: 2000,
      question: 2000,
      trainingCentre: 100,
      subject: 100,
      location: 200,
      website: 254,
      contactInfo: 254,
      description: 500,
    });

    const atLimitEmail = `${'a'.repeat(242)}@example.com`;
    expect(atLimitEmail).toHaveLength(FORM_FIELD_LIMITS.email);
    expect(
      validateEnquiry({
        name: 'ab'.repeat(FORM_FIELD_LIMITS.name / 2),
        email: atLimitEmail,
        phone: '+91 90000 00006',
        message: 'a'.repeat(FORM_FIELD_LIMITS.message),
        trainingCentre: 'a'.repeat(FORM_FIELD_LIMITS.trainingCentre),
      }),
    ).toEqual({});
    expect(
      validateQuestion({
        name: 'ab'.repeat(FORM_FIELD_LIMITS.name / 2),
        email: atLimitEmail,
        question: 'a'.repeat(FORM_FIELD_LIMITS.question),
      }),
    ).toEqual({});

    const overLimitEmail = `${'a'.repeat(243)}@example.com`;
    expect(
      validateEnquiry({
        name: 'ab'.repeat(51),
        email: overLimitEmail,
        phone: 'invalid-phone!',
        message: 'a'.repeat(FORM_FIELD_LIMITS.message + 1),
        trainingCentre: 'a'.repeat(FORM_FIELD_LIMITS.trainingCentre + 1),
      }),
    ).toEqual({
      name: 'Please keep your name to 100 characters or fewer.',
      email: 'Please keep your email to 254 characters or fewer.',
      phone: 'Enter a valid mobile number.',
      message: 'Please keep your message to 2000 characters or fewer.',
      trainingCentre: 'Please keep your training centre to 100 characters or fewer.',
    });
    expect(
      validateQuestion({
        name: 'ab'.repeat(51),
        email: overLimitEmail,
        question: 'a'.repeat(FORM_FIELD_LIMITS.question + 1),
      }),
    ).toEqual({
      name: 'Please keep your name to 100 characters or fewer.',
      email: 'Please keep your email to 254 characters or fewer.',
      question: 'Please keep your question to 2000 characters or fewer.',
    });
  });

  it('marks empty enquiry fields as invalid in the rendered form', async () => {
    const user = userEvent.setup();
    const { default: ContactPage } = await import('../pages/ContactPage');
    render(
      <MemoryRouter>
        <ContactPage />
      </MemoryRouter>,
    );
    await user.click(await screen.findByRole('button', { name: 'Submit Inquiry' }));
    expect(screen.getByText('Enter your name.')).toBeInTheDocument();
    expect(screen.getByText('Enter a valid email address.')).toBeInTheDocument();
    expect(screen.getByText('Please provide at least 10 characters.')).toBeInTheDocument();
    await user.type(screen.getByRole('textbox', { name: /Your name/ }), 'Visitor');
    expect(screen.queryByText('Enter your name.')).not.toBeInTheDocument();
    expect(screen.getByText('Enter a valid email address.')).toBeInTheDocument();
  });

  it('submits the enquiry topic and training centre from the contact form', async () => {
    const user = userEvent.setup();
    submitEnquiryMock.mockClear();
    const { default: ContactPage } = await import('../pages/ContactPage');
    render(
      <MemoryRouter>
        <ContactPage />
      </MemoryRouter>,
    );
    await user.type(await screen.findByRole('textbox', { name: 'Your name *' }), 'Visitor');
    await user.type(
      screen.getByRole('textbox', { name: 'Email address *' }),
      'visitor@example.com',
    );
    await user.type(screen.getByRole('textbox', { name: 'Phone number *' }), '9876543210');
    await user.selectOptions(screen.getByLabelText('Enquiry topic'), 'dojo-information');
    const trainingCentreInput = screen.getByRole('textbox', { name: 'Training centre' });
    expect(trainingCentreInput).toHaveAttribute(
      'maxlength',
      String(FORM_FIELD_LIMITS.trainingCentre),
    );
    await user.type(trainingCentreInput, 'Pumas Cuttack');
    await user.type(
      screen.getByRole('textbox', { name: 'Message *' }),
      'I would like to know more about training.',
    );
    await user.click(screen.getByRole('button', { name: 'Submit Inquiry' }));
    await vi.waitFor(() => expect(submitEnquiryMock).toHaveBeenCalledTimes(1));
    expect(submitEnquiryMock).toHaveBeenCalledWith(
      expect.objectContaining({
        name: 'Visitor',
        email: 'visitor@example.com',
        phone: '9876543210',
        message: 'I would like to know more about training.',
        topic: 'dojo-information',
        trainingCentre: 'Pumas Cuttack',
      }),
    );
  });

  it('marks empty visitor questions as invalid in the rendered form', async () => {
    const user = userEvent.setup();
    const { default: FaqsPage } = await import('../pages/FaqsPage');
    render(<FaqsPage />);
    await user.click(await screen.findByRole('button', { name: 'Submit for Review' }));
    expect(screen.getByText('Enter your name.')).toBeInTheDocument();
    expect(screen.getByText('Enter a valid email address.')).toBeInTheDocument();
    expect(screen.getByText('Please provide at least 10 characters.')).toBeInTheDocument();
  });

  it('validates dojo enquiry fields including email, phone and website', () => {
    const valid = {
      fullName: 'Visitor',
      email: 'visitor@example.com',
      phone: '9876543210',
      subject: 'Get Your Dojo Featured',
      dojoName: 'Pumas Cuttack',
      location: 'Kalyani Nagar, Cuttack 753010',
      website: 'https://example.com',
      contactInfo: '+91 98765 43210',
      description: 'A training centre.',
      message: 'I would like to feature my dojo.',
    };
    expect(validateDojoEnquiry(valid)).toEqual({});
    expect(
      validateDojoEnquiry({
        ...valid,
        email: 'not-an-email',
        phone: '12345',
        website: 'example.com',
        contactInfo: 'ssssssssssss',
      }),
    ).toEqual({
      email: 'Enter a valid email address.',
      phone: 'Enter a valid mobile number.',
      website: 'Enter a valid website URL starting with https://.',
      contactInfo: 'Enter a valid mobile number or email address.',
    });
    expect(validateDojoEnquiry({ ...valid, contactInfo: 'visitor@example.com' })).toEqual({});
  });

  it('toggles dojo visibility and opens the featured dojo enquiry from the listing', async () => {
    const user = userEvent.setup();
    const { default: DojosPage } = await import('../pages/DojosPage');
    render(
      <MemoryRouter>
        <DojosPage />
      </MemoryRouter>,
    );
    expect(await screen.findByRole('heading', { name: 'Pumas Cuttack' })).toBeInTheDocument();
    const viewAll = screen.getByRole('button', { name: 'View all' });
    expect(viewAll).toHaveAttribute('aria-expanded', 'false');
    await user.click(viewAll);
    expect(screen.getByRole('button', { name: 'Show less' })).toHaveAttribute(
      'aria-expanded',
      'true',
    );
    await user.click(screen.getByRole('button', { name: 'Get your Dojo featured' }));
    expect(
      await screen.findByRole('dialog', { name: 'Get your dojo featured' }),
    ).toBeInTheDocument();
    expect(screen.getByLabelText('Full name')).toBeInTheDocument();
    expect(screen.getByLabelText('Subject')).toHaveValue('Get Your Dojo Featured');
  });

  it('filters directory events by the upcoming, ongoing and past status tabs', async () => {
    const user = userEvent.setup();
    const { default: EventsPage } = await import('../pages/EventsPage');
    render(
      <MemoryRouter>
        <EventsPage />
      </MemoryRouter>,
    );
    expect(await screen.findByText('Illustrative State Wushu Championship')).toBeInTheDocument();
    expect(screen.queryByLabelText('Filter events by time')).not.toBeInTheDocument();
    const pastTab = screen.getByRole('button', { name: 'Past events' });
    await user.click(pastTab);
    expect(pastTab).toHaveAttribute('aria-pressed', 'true');
    expect(await screen.findByText('No events match this search')).toBeInTheDocument();
    expect(screen.queryByText('Illustrative State Wushu Championship')).not.toBeInTheDocument();
  });

  it('shows restored dojo content, pending schedule and labelled association contact', async () => {
    const { default: DojoDetailsPage } = await import('../pages/DojoDetailsPage');
    render(
      <MemoryRouter initialEntries={['/dojos/pumas-cuttack']}>
        <Routes>
          <Route path="/dojos/:slug" element={<DojoDetailsPage />} />
        </Routes>
      </MemoryRouter>,
    );
    expect(
      await screen.findByText('A listed Wushu training centre in Cuttack.'),
    ).toBeInTheDocument();
    expect(screen.getByText('Training Schedule')).toBeInTheDocument();
    expect(
      screen.getByText('Training days and timings are pending confirmation.'),
    ).toBeInTheDocument();
    expect(screen.queryByText('Training Disciplines')).not.toBeInTheDocument();
    expect(screen.queryByText(/View More/)).not.toBeInTheDocument();
    expect(screen.getByText('Contact the association')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: '+91 90000 00006' })).toBeInTheDocument();
    expect(screen.queryByText('Contact Details')).not.toBeInTheDocument();
    expect(screen.getByTitle('Map for Pumas Cuttack')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Open in Google Maps ↗' })).toHaveAttribute(
      'href',
      expect.stringContaining('google.com/maps/search'),
    );
  });

  it('filters FAQ content by topic', async () => {
    const user = userEvent.setup();
    const { default: FaqsPage } = await import('../pages/FaqsPage');
    render(<FaqsPage />);
    await user.click(await screen.findByRole('button', { name: 'About Wushu' }));
    expect(await screen.findByText('What is Wushu?')).toBeInTheDocument();
    expect(
      screen.queryByText('What is the difference between Taolu and Sanda?'),
    ).not.toBeInTheDocument();
  });
});
