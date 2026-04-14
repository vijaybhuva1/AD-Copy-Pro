export type AdLanguage = 'English' | 'Gujarati' | 'Hinglish';
export type AdObjective = 'Leads' | 'Sales' | 'Awareness';
export type AdTone = 'Professional' | 'Emotional' | 'Aggressive' | 'Friendly';

export interface AdInputs {
  productName: string;
  targetAudience: string;
  location?: string;
  language: AdLanguage;
  objective: AdObjective;
  features: string;
  offer: string;
  tone: AdTone;
}

export interface AdCopyOutput {
  primaryText: string[];
  headlines: string[];
  descriptions: string[];
  hooks: string[];
  ctaOptions: string[];
}
