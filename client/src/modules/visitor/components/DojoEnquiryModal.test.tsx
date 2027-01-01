import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { DojoEnquiryModal } from './DojoEnquiryModal';
import { dojoEnquiryContent } from '../data/dojoEnquiryContent';

describe('DojoEnquiryModal', () => {
  it('shows inline errors for invalid fields and does not submit', async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn(async () => undefined);
    render(
      <DojoEnquiryModal
        content={dojoEnquiryContent}
        onClose={() => undefined}
        onSubmit={onSubmit}
      />,
    );

    await user.click(screen.getByRole('button', { name: 'Send message' }));

    expect(screen.getByText('Enter your full name.')).toBeInTheDocument();
    expect(screen.getByText('Enter a valid email address.')).toBeInTheDocument();
    expect(screen.getByText('Enter your phone number.')).toBeInTheDocument();
    expect(screen.getByText('Enter the dojo name.')).toBeInTheDocument();
    expect(screen.getByText('Enter the location.')).toBeInTheDocument();
    expect(screen.getByText('Enter a valid mobile number or email address.')).toBeInTheDocument();
    expect(onSubmit).not.toHaveBeenCalled();

    await user.type(screen.getByPlaceholderText('Your full name'), 'Visitor');
    expect(screen.queryByText('Enter your full name.')).not.toBeInTheDocument();
    expect(screen.getByText('Enter a valid email address.')).toBeInTheDocument();
  });

  it('validates the optional website, submits valid values and shows success', async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn(async () => undefined);
    render(
      <DojoEnquiryModal
        content={dojoEnquiryContent}
        onClose={() => undefined}
        onSubmit={onSubmit}
      />,
    );

    expect(screen.getByLabelText('Subject')).toHaveValue('Get Your Dojo Featured');

    await user.type(screen.getByLabelText('Full name'), 'Visitor');
    await user.type(screen.getByLabelText('Email address'), 'visitor@example.com');
    await user.type(screen.getByLabelText('Phone number'), '9876543210');
    await user.type(screen.getByLabelText('Dojo name'), 'Pumas Cuttack');
    await user.type(screen.getByLabelText('Location'), 'Kalyani Nagar, Cuttack 753010');
    await user.type(screen.getByLabelText('Contact information'), '+91 98765 43210');
    await user.type(screen.getByLabelText('Official website (optional)'), 'example.com');
    await user.type(screen.getByLabelText('Message'), 'I would like to feature my dojo.');

    await user.click(screen.getByRole('button', { name: 'Send message' }));
    expect(
      screen.getByText('Enter a valid website URL starting with https://.'),
    ).toBeInTheDocument();
    expect(onSubmit).not.toHaveBeenCalled();

    await user.clear(screen.getByPlaceholderText('https://'));
    await user.type(screen.getByPlaceholderText('https://'), 'https://example.com');
    await user.click(screen.getByRole('button', { name: 'Send message' }));

    expect(await screen.findByText('Enquiry sent')).toBeInTheDocument();
    expect(onSubmit).toHaveBeenCalledTimes(1);
    expect(onSubmit).toHaveBeenCalledWith(
      expect.objectContaining({
        fullName: 'Visitor',
        email: 'visitor@example.com',
        phone: '9876543210',
        subject: 'Get Your Dojo Featured',
        dojoName: 'Pumas Cuttack',
        website: 'https://example.com',
      }),
    );
  });

  it('shows the submit error in an alert and never shows success when sending fails', async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn(async () => {
      throw new Error(dojoEnquiryContent.fallbackErrorMessage);
    });
    render(
      <DojoEnquiryModal
        content={dojoEnquiryContent}
        onClose={() => undefined}
        onSubmit={onSubmit}
      />,
    );

    await user.type(screen.getByLabelText('Full name'), 'Visitor');
    await user.type(screen.getByLabelText('Email address'), 'visitor@example.com');
    await user.type(screen.getByLabelText('Phone number'), '9876543210');
    await user.type(screen.getByLabelText('Dojo name'), 'Pumas Cuttack');
    await user.type(screen.getByLabelText('Location'), 'Kalyani Nagar, Cuttack 753010');
    await user.type(screen.getByLabelText('Contact information'), 'visitor@example.com');
    await user.type(screen.getByLabelText('Message'), 'I would like to feature my dojo.');

    await user.click(screen.getByRole('button', { name: 'Send message' }));

    expect(onSubmit).toHaveBeenCalledTimes(1);
    const alert = await screen.findByRole('alert');
    expect(alert).toHaveTextContent(dojoEnquiryContent.fallbackErrorMessage);
    expect(screen.queryByText('Enquiry sent')).not.toBeInTheDocument();
  });
});
