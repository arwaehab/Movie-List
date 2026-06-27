import { Rating } from './rating.enum';

export const RATING_META: Record<Rating, { code: string; desc: string }> = {
  [Rating.G]:    { code: 'G',     desc: 'General Audience' },
  [Rating.PG]:   { code: 'PG',    desc: 'Parental Guidance Suggested' },
  [Rating.PG13]: { code: 'PG-13', desc: 'Parents Strongly Cautioned' },
  [Rating.NC17]: { code: 'NC-17', desc: 'Adults Only (18+)' }
};
