export type InquiryCategory =
  | 'farmer-pilot'
  | 'origlena-mitra'
  | 'institution'
  | 'research-yip'
  | 'general';

export interface ContactFormValues {
  fullName: string;
  email: string;
  phone: string;
  organization: string;
  location: string;
  category: InquiryCategory;
  message: string;
}

export type ContactFieldKey = keyof ContactFormValues;

export type ContactValidationErrorCode =
  | 'required'
  | 'name_too_short'
  | 'invalid_email'
  | 'invalid_phone'
  | 'message_too_short'
  | 'message_too_long';

export interface ContactValidationResult {
  isValid: boolean;
  errors: Partial<Record<ContactFieldKey, ContactValidationErrorCode>>;
}

export const INITIAL_CONTACT_VALUES: ContactFormValues = {
  fullName: '',
  email: '',
  phone: '',
  organization: '',
  location: '',
  category: 'farmer-pilot',
  message: '',
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_PATTERN = /^[+\d][\d\s\-()]{7,18}$/;

export function validateContactForm(values: ContactFormValues): ContactValidationResult {
  const errors: Partial<Record<ContactFieldKey, ContactValidationErrorCode>> = {};

  const trimmedName = values.fullName.trim();
  if (!trimmedName) {
    errors.fullName = 'required';
  } else if (trimmedName.length < 2) {
    errors.fullName = 'name_too_short';
  }

  const trimmedEmail = values.email.trim();
  if (!trimmedEmail) {
    errors.email = 'required';
  } else if (!EMAIL_PATTERN.test(trimmedEmail)) {
    errors.email = 'invalid_email';
  }

  const trimmedPhone = values.phone.trim();
  if (trimmedPhone.length > 0 && !PHONE_PATTERN.test(trimmedPhone)) {
    errors.phone = 'invalid_phone';
  }

  const trimmedLocation = values.location.trim();
  if (!trimmedLocation) {
    errors.location = 'required';
  }

  const trimmedMessage = values.message.trim();
  if (!trimmedMessage) {
    errors.message = 'required';
  } else if (trimmedMessage.length < 20) {
    errors.message = 'message_too_short';
  } else if (trimmedMessage.length > 1500) {
    errors.message = 'message_too_long';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}
