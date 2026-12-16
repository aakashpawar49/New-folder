// Span of reference codes held by a list of records, e.g. [{ code: 'P1' }, ..., { code: 'P9' }] -> "P1–P9".
export const codeRange = (records) => {
  if (!records.length) return '';
  const first = records[0].code;
  const last = records[records.length - 1].code;
  return first === last ? first : `${first}–${last}`;
};

// Month and year of the build, set in vite.config.js. Shown as the sheet's revision.
export const REVISION = __REVISION__;
