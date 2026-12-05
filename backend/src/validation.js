import catalog from './catalog.json' with { type: 'json' };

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

export function badRequest(message) {
  return Object.assign(new Error(message), { status: 400 });
}

export function emailAddress(value) {
  if (typeof value !== 'string' || value.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())) {
    throw badRequest('Enter a valid email address.');
  }
  return value.trim().toLowerCase();
}

export function validateSubmission(kind, body) {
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
    if (name.endsWith('mode') && !['Online', 'Onsite', 'Either'].includes(cleaned)) {
      throw badRequest('Select an available class mode.');
    }
  }
  if (schema.required.some(name => !data[name])) throw badRequest('Complete the required fields.');
  const course = data.course || data['demo-course'];
  if (course && !catalog.courses.some(item => item.id === course) && !(kind === 'demo' && catalog.events.includes(course))) {
    throw badRequest('Select an available course.');
  }
  if (data['demo-date']) {
    const date = new Date(data['demo-date'] + 'T00:00:00Z');
    if (!/^\d{4}-\d{2}-\d{2}$/.test(data['demo-date']) || !Number.isFinite(date.getTime()) || date.toISOString().slice(0, 10) !== data['demo-date']) {
      throw badRequest('Enter a valid demo date.');
    }
  }
  return data;
}
