export interface OperatorFarmerDraft {
  farmerName: string;
  village: string;
  block: string;
  phone: string;
  preferredLanguage: 'bn' | 'hi' | 'en';
  primaryCrop: string;
}

export type OperatorFarmerField = keyof OperatorFarmerDraft;
export type OperatorValidationError = 'required' | 'invalid_phone' | 'name_too_short';

export interface OperatorValidationResult {
  isValid: boolean;
  errors: Partial<Record<OperatorFarmerField, OperatorValidationError>>;
}

export const INITIAL_OPERATOR_FARMER_DRAFT: OperatorFarmerDraft = {
  farmerName: '',
  village: '',
  block: 'Harirampur',
  phone: '',
  preferredLanguage: 'bn',
  primaryCrop: '',
};

const PHONE_REGEX = /^[+\d][\d\s\-()]{7,18}$/;

export function validateOperatorFarmerDraft(
  draft: OperatorFarmerDraft
): OperatorValidationResult {
  const errors: Partial<Record<OperatorFarmerField, OperatorValidationError>> = {};

  if (!draft.farmerName.trim()) {
    errors.farmerName = 'required';
  } else if (draft.farmerName.trim().length < 2) {
    errors.farmerName = 'name_too_short';
  }

  if (!draft.village.trim()) {
    errors.village = 'required';
  }

  if (!draft.block.trim()) {
    errors.block = 'required';
  }

  if (!draft.phone.trim()) {
    errors.phone = 'required';
  } else if (!PHONE_REGEX.test(draft.phone.trim())) {
    errors.phone = 'invalid_phone';
  }

  if (!draft.primaryCrop.trim()) {
    errors.primaryCrop = 'required';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}
