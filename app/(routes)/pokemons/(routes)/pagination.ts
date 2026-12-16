import { createParser, createSerializer } from 'nuqs';

export const pageParser = createParser({
  parse(value) {
    const page = Number(value);
    return /^\d+$/.test(value) && Number.isSafeInteger(page) && page > 0 ? page : null;
  },
  serialize: String
}).withDefault(1).withOptions({ history: 'push' });

export const withPage = createSerializer({ page: pageParser });
