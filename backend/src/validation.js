const fields = {
  enrollment: {
    required: ['student_name', 'phone', 'email', 'course', 'mode'],
    optional: ['student_age', 'parent_name', 'city', 'timing', 'message'],
  },
  demo: {
    required: ['demo-name', 'demo-email'],
    optional: ['demo-student', 'demo-age', 'demo-phone', 'demo-course', 'demo-date', 'demo-mode', 'demo-time', 'demo-message'],
  },
  contact: {
    required: ['c-name', 'c-email', 'c-message'],
    optional: ['c-phone', 'c-subject'],
  },
  newsletter: { required: ['email'], optional: [] },
};

export const courseModes = ['Online', 'Onsite', 'Both'];
export const classModes = ['Online', 'Onsite'];
export const modeLabel = mode => mode === 'Onsite' ? 'in person' : mode === 'Online' ? 'online' : 'online or in person';
// Records saved before online classes existed have no mode, which means in person.
export const offersMode = (courseMode, mode) => (courseMode || 'Onsite') === 'Both' || (courseMode || 'Onsite') === mode;

export function badRequest(message) {
  return Object.assign(new Error(message), { status: 400 });
}

export function httpsLink(value, label = 'link') {
  if (value === undefined || value === null || value === '') return '';
  if (typeof value !== 'string' || value.trim().length > 1000) throw badRequest('Enter a valid ' + label + '.');
  let url;
  try { url = new URL(value.trim()); } catch { throw badRequest('Enter an HTTPS ' + label + '.'); }
  if (url.protocol !== 'https:' || url.username || url.password) throw badRequest('Enter an HTTPS ' + label + '.');
  return url.href;
}

export function emailAddress(value) {
  if (typeof value !== 'string' || value.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())) {
    throw badRequest('Enter a valid email address.');
  }
  return value.trim().toLowerCase();
}

export async function validateSubmission(kind, body, content) {
  const schema = Object.hasOwn(fields, kind) ? fields[kind] : null;
  if (!schema) throw Object.assign(new Error('Form not found.'), { status: 404 });
  const data = {};
  for (const name of [...schema.required, ...schema.optional]) {
    const value = body?.[name];
    if (value === undefined || value === '') continue;
    if (typeof value !== 'string' || value.length > (name.endsWith('message') ? 4000 : 254)) {
      throw badRequest('Check the length and format of your entries.');
    }
    const cleaned = value.trim();
    if (!cleaned) continue;
    data[name] = name.endsWith('email') ? emailAddress(cleaned) : cleaned;
    if (['student_age', 'demo-age'].includes(name) && (!/^\d+$/.test(cleaned) || Number(cleaned) < 5 || Number(cleaned) > 70)) {
      throw badRequest('Enter an age from 5 to 70.');
    }
    const allowedModes = name === 'mode' ? classModes : [...classModes, 'Either'];
    if (name.endsWith('mode') && !allowedModes.includes(cleaned)) {
      throw badRequest('Select an available class format.');
    }
  }
  if (schema.required.some(name => !data[name])) throw badRequest('Complete the required fields.');
  const course = data.course || data['demo-course'];
  let offered = 'Both';
  if (course) {
    const options = [{ group: 'courses', 'record.id': course }];
    if (kind === 'demo') options.push({ group: 'events', 'record.title': course });
    const available = await content.findOne({ published: true, $or: options }, { projection: { group: 1, 'record.mode': 1 } });
    if (!available) throw badRequest('Select an available course.');
    offered = available.record.mode || 'Onsite';
  }
  if (kind === 'enrollment' && !offersMode(offered, data.mode)) {
    throw badRequest('This course runs ' + modeLabel(offered) + ' only. Choose that class format.');
  }
  if (kind === 'demo') {
    const submitted = data['demo-mode'];
    if (offered !== 'Both' && submitted && submitted !== offered) throw badRequest('Select the class format offered for this demo.');
    data['demo-mode'] = submitted || (offered === 'Both' ? 'Either' : offered);
  }
  if (data['demo-date']) {
    const date = new Date(data['demo-date'] + 'T00:00:00Z');
    if (!/^\d{4}-\d{2}-\d{2}$/.test(data['demo-date']) || !Number.isFinite(date.getTime()) || date.toISOString().slice(0, 10) !== data['demo-date']) {
      throw badRequest('Enter a valid demo date.');
    }
  }
  return data;
}
