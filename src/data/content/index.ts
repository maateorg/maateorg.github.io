/**
 * All the text on the site lives here, in English and Spanish.
 * Text wrapped in [[double brackets]] is a placeholder: it is shown
 * highlighted so it is easy to spot and fill in before publishing.
 */

import type { Lang, Content } from './types';
import { en } from './en';
import { es } from './es';

export * from './types';
export { profile } from './profile';

export const content: Record<Lang, Content> = { en, es };
