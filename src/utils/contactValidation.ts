export interface ContactFormValues {
  fullName: string;
  email: string;
  subject: string;
  message: string;
  honeypot: string;
}

export type ContactFormErrors = Partial<Record<keyof ContactFormValues | 'form', string>>;

export interface ContactValidationResult {
  valid: boolean;
  isSpam: boolean;
  errors: ContactFormErrors;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateContactForm(
  values: ContactFormValues,
  formOpenedAtMs: number,
  submittedAtMs: number = Date.now()
): ContactValidationResult {
  const errors: ContactFormErrors = {};

  if (values.honeypot.trim().length > 0) {
    return {
      valid: false,
      isSpam: true,
      errors: {
        form: 'Submission blocked by automated spam filter.',
      },
    };
  }

  if (submittedAtMs - formOpenedAtMs < 400) {
    return {
      valid: false,
      isSpam: true,
      errors: {
        form: 'Please review your inquiry briefly before submitting.',
      },
    };
  }

  if (values.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name (at least 2 characters).';
  }

  const email = values.email.trim();
  if (!email) {
    errors.email = 'Please provide an email address.';
  } else if (!EMAIL_PATTERN.test(email)) {
    errors.email = 'Please enter a valid email address (e.g. name@institution.edu).';
  }

  if (values.subject.trim().length < 3) {
    errors.subject = 'Please enter a subject for your academic inquiry.';
  }

  if (values.message.trim().length < 10) {
    errors.message = 'Please include a brief message (at least 10 characters).';
  }

  return {
    valid: Object.keys(errors).length === 0,
    isSpam: false,
    errors,
  };
}
