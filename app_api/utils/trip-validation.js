// Keep trip input checks together for both adding and editing trips.
const fields = ['code', 'name', 'length', 'start', 'resort', 'perPerson', 'image', 'description'];
const editableFields = fields.filter(field => field !== 'code');

function validateTrip(data, { partial = false } = {}) {
  if (!data || typeof data !== 'object' || Array.isArray(data)) {
    return { value: {}, errors: { body: 'Enter the trip details as an object.' } };
  }
  const errors = {};
  const value = {};
  const allowed = partial ? editableFields : fields;
  // Don't let extra fields get passed straight into MongoDB.
  for (const field of Object.keys(data)) {
    if (!allowed.includes(field)) errors[field] = 'This field cannot be changed.';
  }
  // New trips need everything, while edits only check what was sent.
  for (const field of allowed) {
    if (data[field] === undefined) {
      if (!partial) errors[field] = 'This field is required.';
      continue;
    }
    if (typeof data[field] !== 'string' || !data[field].trim()) {
      errors[field] = 'Enter a value for this field.';
      continue;
    }
    const trimmed = data[field].trim();
    if (trimmed.length > (field === 'description' ? 2000 : 200)) {
      errors[field] = 'This value is too long.';
      continue;
    }
    if (field === 'start') {
      // Use one date format rather than guessing which date was entered.
      if (!/^\d{4}-\d{2}-\d{2}$/.test(trimmed) || Number.isNaN(Date.parse(trimmed)) ||
          new Date(trimmed).toISOString().slice(0, 10) !== trimmed) {
        errors[field] = 'Enter the date as YYYY-MM-DD.';
        continue;
      }
    }
    if (field === 'perPerson' && !/^\$?(?:0|[1-9]\d{0,7})(?:\.\d{1,2})?$/.test(trimmed)) {
      errors[field] = 'Enter a price like 799.00 or $799.00.';
      continue;
    }
    if (field === 'code' && !/^[A-Za-z0-9_-]{2,30}$/.test(trimmed)) {
      errors[field] = 'Use 2 to 30 letters, numbers, underscores, or hyphens.';
      continue;
    }
    value[field] = trimmed;
  }
  if (partial && !Object.keys(data).length) errors.body = 'Enter at least one field to update.';
  return { value, errors };
}
module.exports = { validateTrip };
