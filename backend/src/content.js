import { ObjectId } from 'mongodb';
import seed from './academy-seed.json' with { type: 'json' };
import { badRequest, courseModes, emailAddress } from './validation.js';

const groups = ['courses', 'articles', 'events', 'faqs', 'testimonials', 'quiz', 'projects', 'settings', 'pageCopy', 'pageImages', 'instructors'];
const fixedGroups = new Set(['settings', 'pageCopy', 'pageImages']);
const inboxes = { enrollment: 'enrollment_requests', demo: 'demo_requests', contact: 'contact_requests', newsletter: 'newsletter', users: 'users' };
const statuses = ['new', 'reviewed', 'confirmed', 'closed', 'archived'];
const idPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const errorStatus = (status, message) => Object.assign(new Error(message), { status });
const previousInstructorFields = {
  'ayesha-khan': ['4aa5b4004c', '29b37d0721', 'ce10fe4a93', 'cd70703df3', '4d970e24b2', 'e5e429bcc9', '5e41017e8b'],
  'hamza-siddiqui': ['1ad37fee99', 'c1fa4f73a7', 'd4263748c9', 'd058025dbc', '74a54a555f', '711bf35988', 'bc4c6561d8'],
  'sana-iqbal': ['ba2978eeac', '84f982e5f2', 'dd065eec92', '6e3604888c', 'a8323a2a9b', 'd9a36850b7', '0599dc9732'],
  'fatima-noor': ['ec80e33913', 'aab2cb2a94', 'e744fce7ff', '061d504542', '7d1f936f24', 'f4beb9af58', 'c5035651e8'],
};
const oldInstructorKeys = Object.values(previousInstructorFields).map(fields => fields.map(id => 'about-' + id));
const retiredInstructorSlots = {
  pageCopy: oldInstructorKeys.flatMap(ids => ids.slice(0, -1).map(id => 'pageCopy/' + id)),
  pageImages: oldInstructorKeys.map(ids => 'pageImages/' + ids.at(-1)),
};

export async function seedContent(db) {
  const collection = db.collection('site_content');
  for (const group of groups) {
    let records = seed[group];
    if (group === 'instructors') {
      const old = await collection.find({ _id: { $in: [...retiredInstructorSlots.pageCopy, ...retiredInstructorSlots.pageImages] } }).toArray();
      const fields = new Map(old.map(item => [item._id, item.record]));
      records = records.map(profile => {
        const ids = previousInstructorFields[profile.id];
        if (!ids) return profile;
        const [name, title, bio, ...specialties] = ids.slice(0, -1).map(id => fields.get('pageCopy/about-' + id)?.text);
        return {
          ...profile, name: name || profile.name, title: title ?? profile.title, bio: bio ?? profile.bio,
          image: fields.get('pageImages/about-' + ids.at(-1))?.image ?? profile.image,
          specialties: specialties.map((value, index) => value ?? profile.specialties[index]).filter(Boolean),
        };
      });
    }
    await collection.bulkWrite(records.map((record, order) => ({
      updateOne: { filter: { _id: group + '/' + record.id }, update: { $setOnInsert: { group, record, order, published: true } }, upsert: true },
    })), { ordered: false });
  }
  // Upgrade only the previous stock image. Keep any image chosen in the admin panel.
  await db.collection('site_content').updateOne(
    { _id: 'settings/general', 'record.heroImage': '/images/photo-1503676260728-1c00da094a0b-1200.jpg' },
    { $set: { 'record.heroImage': seed.settings[0].heroImage }, $inc: { revision: 1 } },
  );
  // Copy in settings introduced after the original site was seeded.
  await db.collection('site_content').updateOne(
    { _id: 'settings/general', $or: Object.keys(seed.settings[0]).map(key => ({ ['record.' + key]: { $exists: false } })) },
    [{ $set: { record: { $mergeObjects: [{ $literal: seed.settings[0] }, '$record'] }, revision: { $add: [{ $ifNull: ['$revision', 0] }, 1] } } }],
  );
  // Office hours changed to 9 AM – 5 PM. Update only the original seeded value, not hours set in the admin panel.
  await db.collection('site_content').updateOne(
    { _id: 'settings/general', 'record.hours': { $in: ['Mon ? Sat, 10:00 AM ? 8:00 PM', 'Mon – Sat, 10:00 AM – 8:00 PM'] } },
    { $set: { 'record.hours': seed.settings[0].hours }, $inc: { revision: 1 } },
  );
  // Refresh the original hero copy while preserving text edited in the admin panel.
  const originalHeroCopy = {
    heroTitle: "Learn AI & New Technologies",
    heroAccent: "the Smart Way",
    heroDescription: "Simple, fun and hands-on classes in AI, coding, robotics and digital skills for kids and students ? online, or onsite in Karachi.",
  };
  for (const [key, previous] of Object.entries(originalHeroCopy)) {
    await db.collection('site_content').updateOne(
      { _id: 'settings/general', ['record.' + key]: previous },
      { $set: { ['record.' + key]: seed.settings[0][key] }, $inc: { revision: 1 } },
    );
  }
  await collection.bulkWrite(seed.courses.filter(course => course.instructorProfile).map(course => ({
    updateOne: {
      filter: { _id: 'courses/' + course.id, 'record.instructor': course.instructor, 'record.instructorProfile': { $exists: false } },
      update: { $set: { 'record.instructorProfile': course.instructorProfile }, $inc: { revision: 1 } },
    },
  })));
  await offerOnlineClasses(db);
  const updates = [];
  // Refresh seeded AI tool copy while retaining changes made in the admin panel.
  const previousToolCopy = {
    "ai-tools-e88d9290f4": "The tools everyone is talking about, explained honestly",
    "ai-tools-4fd5a2874a": "We teach these tools in class, so here is what each one actually does, how to use it safely, and a small activity to try at home.",
    "ai-tools-2a87d064b3": "A chat assistant that answers questions, explains ideas and helps you plan.",
    "ai-tools-3d0c3cbb72": "Use a school account or a parent's account, never share your full name, address or photos, and check every answer with a teacher or book.",
    "ai-tools-e6ac81fc3d": "Ask it to explain photosynthesis as a football match, then ask it two quiz questions.",
    "ai-tools-9894ed1433": "An assistant that is especially good at reading long documents and writing clearly.",
    "ai-tools-4e9fd2812f": "Paste only your own work or public text — never a friend's private document or anything with personal details.",
    "ai-tools-1582054a2f": "Upload a short article and ask for a five-line summary, then rewrite it in your own words.",
    "ai-tools-1e3f5ca5d2": "Google's AI assistant, connected to search, so it can help with current information.",
    "ai-tools-eed76f2f64": "Turn on the family's safe-search settings, and treat answers about news as a starting point to verify.",
    "ai-tools-5a2ae246d5": "Compare three sources about the same science news story and spot where they disagree.",
    "ai-tools-4d9befc7ec": "Design tools with AI helpers for backgrounds, text ideas and removing objects.",
    "ai-tools-7d334475d8": "Use your own photos or free stock, and give credit when you use someone else's image.",
    "ai-tools-3f21ed9408": "Design a poster for a school event using an AI background and your own headline.",
    "ai-tools-2c66745445": "Creates images from a written description — style, lighting and mood all come from your words.",
    "ai-tools-460b32320d": "Always with a parent or teacher nearby, and never generate images of real people without permission.",
    "ai-tools-6565801743": "Write three prompts for the same scene and compare how each one changes the mood.",
    "ai-tools-2b834d50d7": "Turns images and text into short video clips and helps clean up footage.",
    "ai-tools-17ba0e0614": "Use it for your own projects only, and never upload videos of other people without asking.",
    "ai-tools-44ab1591b0": "Make a 6-second animated intro for a school presentation.",
    "ai-tools-db0712b010": "Converts text into natural-sounding speech for videos and projects.",
    "ai-tools-2d2f505d2e": "Only use your own voice or a clearly labelled synthetic voice — never impersonate someone.",
    "ai-tools-6cd780787d": "Narrate a two-minute documentary clip about your favourite animal.",
    "ai-tools-2c72815686": "Suggests code as you type, like a very fast assistant sitting next to you.",
    "ai-tools-8635fe3174": "Type the code yourself first, then compare. Reading the suggestion matters more than accepting it.",
    "ai-tools-ebb2c8a3cc": "Write a function to score a quiz, then ask Copilot for a better version and explain the difference.",
    "ai-tools-12b3147078": "Reads the sources you give it and answers questions using only those — good for homework honesty.",
    "ai-tools-cdf2e46f2f": "Feed it your textbook chapter or class notes, not random web pages.",
    "ai-tools-9ead0963ea": "Turn a chapter into a study guide and a ten-question practice quiz."
  };
  for (const item of seed.pageCopy.filter(({ id }) => Object.hasOwn(previousToolCopy, id))) {
    updates.push({ updateOne: {
      filter: { _id: 'pageCopy/' + item.id, 'record.text': previousToolCopy[item.id] },
      update: { $set: { 'record.text': item.text }, $inc: { revision: 1 } },
    } });
  }
  await collection.bulkWrite(updates);
  await db.collection('site_content').createIndex({ group: 1, published: 1, order: 1 });
}

// The academy now runs online and in-person classes. Run once, so formats and text set later in the admin panel stay.
async function offerOnlineClasses(db) {
  const migrations = db.collection('content_migrations');
  if (await migrations.findOne({ _id: 'online-and-onsite-classes' })) return;
  const collection = db.collection('site_content');
  await collection.updateMany({ group: 'courses', 'record.mode': { $in: ['Onsite', null] } }, {
    $set: { 'record.mode': 'Both' }, $inc: { revision: 1 },
  });
  // Replace campus-only wording only where it is still the original text.
  const campusOnly = {
    'pageCopy/about-3d2d7afc68': 'We teach in plain language, in English and Urdu, at our Time Global Tech campus in Karachi. Parents can sit in on a free demo class.',
    'pageCopy/about-dc4b74a188': 'Evening and weekend batches take place at our Karachi campus, so school always comes first.',
    'pageCopy/home-dc4b74a188': 'Evening and weekend batches take place at our Karachi campus, so school always comes first.',
    'pageCopy/courses-abf4141790': 'Every course is small-group, project-based and taught by a working professional. All classes meet at our Karachi campus. Filter by category or age group.',
    'pageCopy/parents-59eefcfb4c': 'In-person classes in Karachi',
    'pageCopy/parents-1083b305f8': 'Students attend small-group classes at our Karachi campus and work directly with their instructors.',
  };
  const updates = seed.pageCopy.filter(item => Object.hasOwn(campusOnly, 'pageCopy/' + item.id)).map(item => ({ updateOne: {
    filter: { _id: 'pageCopy/' + item.id, 'record.text': campusOnly['pageCopy/' + item.id] },
    update: { $set: { 'record.text': item.text }, $inc: { revision: 1 } },
  } }));
  updates.push({ updateOne: {
    filter: { _id: 'settings/general', 'record.heroDescription': 'Hands-on AI, coding, and robotics classes for kids and teens. Build real projects with expert instructors at our Karachi campus.' },
    update: { $set: { 'record.heroDescription': seed.settings[0].heroDescription }, $inc: { revision: 1 } },
  } });
  const faq = seed.faqs.find(item => item.id === 'faq-5');
  updates.push({ updateOne: {
    filter: { _id: 'faqs/faq-5', 'record.a': 'All courses are taught in person at the Time Global Tech campus in Karachi. Classes run in small groups.' },
    update: { $set: { 'record.a': faq.a }, $inc: { revision: 1 } },
  } });
  await collection.bulkWrite(updates);
  await migrations.updateOne({ _id: 'online-and-onsite-classes' }, { $set: { completedAt: new Date() } }, { upsert: true });
}

function validImage(value) {
  return /^\/images\/[a-zA-Z0-9._-]+$/.test(value) || /^https:\/\/[^\s]+$/i.test(value);
}

function cleanRecord(group, id, input, previous) {
  if (!input || typeof input !== 'object' || Array.isArray(input)) throw badRequest('Provide valid content fields.');
  const template = seed[group][0];
  const record = { id };
  for (const [key, example] of Object.entries(template)) {
    if (key === 'id') continue;
    const value = key === 'page' ? previous?.page : key === 'instructorProfile' && input[key] === undefined ? (previous && Object.hasOwn(previous, key) ? previous[key] : '') : input[key];
    if (key === 'instructorProfile' && value === null) {
      record[key] = null;
      continue;
    }
    if (typeof example === 'string') {
      if (typeof value !== 'string' || value.length > (key === 'content' ? 20000 : 3000)) throw badRequest('Enter a valid value for ' + key + '.');
      record[key] = value.trim();
      if (/image/i.test(key) && record[key] && !validImage(record[key])) throw badRequest('Images need an HTTPS URL or a local /images/ path.');
      const sitePath = ['privacyUrl', 'termsUrl'].includes(key) && /^\/[a-z0-9/_-]*$/i.test(record[key]) && !record[key].startsWith('//');
      if (key.endsWith('Url') && record[key] && !sitePath && !/^https:\/\/[^\s]+$/i.test(record[key])) throw badRequest('Enter an HTTPS link for ' + key + '.');
    } else if (key === 'price' && value === null) {
      record[key] = null;
    } else if (typeof example === 'number') {
      if (typeof value !== 'number' || !Number.isFinite(value) || value < 0) throw badRequest('Enter a nonnegative number for ' + key + '.');
      record[key] = value;
    } else if (typeof example === 'boolean') {
      if (typeof value !== 'boolean') throw badRequest('Select a value for ' + key + '.');
      record[key] = value;
    } else if (Array.isArray(example)) {
      if (!Array.isArray(value) || value.length > 100) throw badRequest('Enter a valid list for ' + key + '.');
      if (key === 'syllabus') {
        if (value.some(row => !row || !Number.isInteger(row.week) || row.week < 1 || typeof row.title !== 'string' || !row.title.trim() || row.title.length > 200 || typeof row.detail !== 'string' || row.detail.length > 1000)) {
          throw badRequest('Syllabus requires a week number, title and detail per item.');
        }
        record[key] = value.map(({ week, title, detail }) => ({ week, title, detail }));
      } else {
        if (value.some(entry => typeof entry !== 'string' || !entry.trim() || entry.length > 1000)) throw badRequest('Each entry in ' + key + ' must be text.');
        record[key] = value.map(entry => entry.trim());
      }
    }
  }
  const primary = { courses: 'title', articles: 'title', events: 'title', faqs: 'q', testimonials: 'name', quiz: 'question', projects: 'title', settings: 'name', pageCopy: 'text', pageImages: 'image', instructors: 'name' }[group];
  if (!record[primary]) throw badRequest('Enter a value for ' + primary + '.');
  if (['events', 'courses'].includes(group) && !courseModes.includes(record.mode)) throw badRequest('Choose a class format: Online, Onsite or Both.');
  if (group === 'courses' && (!record.category || !record.age_group || !record.description)) throw badRequest('Course category, age group and description are required.');
  if (group === 'events' && !/^\d{4}-\d{2}-\d{2}$/.test(record.date)) throw badRequest('Enter a date as YYYY-MM-DD.');
  if (group === 'quiz' && (record.options.length < 2 || !Number.isInteger(record.correct_index) || record.correct_index >= record.options.length)) {
    throw badRequest('Add at least two quiz options and enter the correct zero-based option index.');
  }
  if (record.rating > 5 || (group === 'testimonials' && !Number.isInteger(record.rating))) throw badRequest('Ratings must be between 0 and 5. Testimonials use whole stars.');
  if (group === 'settings') {
    record.email = emailAddress(record.email);
    if (!/^\+?[\d ()-]{7,22}$/.test(record.phone) || !/^\d{8,16}$/.test(record.whatsapp)) throw badRequest('Enter valid phone and WhatsApp numbers.');
  }
  return record;
}

export function attachContent(app, db, currentUser) {
  const content = db.collection('site_content');

  const publicCacheMs = 60_000;
  let publicSnapshot = {};
  const invalidatePublicCache = () => { publicSnapshot = {}; };

  function publishedContent() {
    const snapshot = publicSnapshot;
    if (snapshot.value && snapshot.expiresAt > Date.now()) return snapshot.value;
    if (!snapshot.pending) {
      snapshot.pending = content.find({ published: true }, { projection: { group: 1, record: 1, _id: 0 } })
        .sort({ order: 1, _id: 1 }).toArray().then(rows => {
          const result = Object.fromEntries(groups.map(group => [group, []]));
          for (const { group, record } of rows) result[group]?.push(record);
          snapshot.value = result;
          snapshot.expiresAt = Date.now() + publicCacheMs;
          return result;
        }).finally(() => { snapshot.pending = null; });
    }
    return snapshot.pending;
  }

  app.get('/api/content', async (_, res) => {
    res.set('Cache-Control', 'public, no-cache').json(await publishedContent());
  });

  app.use('/api/admin', async (req, res, next) => {
    res.set('Cache-Control', 'no-store');
    const user = await currentUser(req, 'admin');
    if (!user) return res.status(401).json({ error: 'Sign in to open the admin panel.' });
    if (user.role !== 'admin') return res.status(403).json({ error: 'This account does not have admin access.' });
    next();
  });

  app.get('/api/admin/overview', async (_, res) => {
    const requestNames = { enrollment: 'student_name', demo: 'demo-name', contact: 'c-name' };
    const [totals, publishedCourses, requestActivity] = await Promise.all([
      Promise.all(Object.entries(inboxes).map(async ([key, collection]) => [key, await db.collection(collection).countDocuments()])),
      content.countDocuments({ group: 'courses', published: true }),
      Promise.all(Object.entries(requestNames).map(async ([kind, nameField]) => {
        const collection = db.collection(inboxes[kind]);
        const [pending, rows] = await Promise.all([
          collection.countDocuments({ status: 'new' }),
          collection.find({ createdAt: { $type: 'date' } }, {
            projection: { createdAt: 1, status: 1, [nameField]: 1 },
          }).sort({ createdAt: -1, _id: -1 }).limit(5).toArray(),
        ]);
        return { kind, pending, recent: rows.map(row => ({
          id: row._id, kind, createdAt: row.createdAt, status: row.status || 'new', name: row[nameField],
        })) };
      })),
    ]);
    const recent = requestActivity.flatMap(item => item.recent).sort((a, b) => b.createdAt - a.createdAt).slice(0, 5);
    const pending = Object.fromEntries(requestActivity.map(item => [item.kind, item.pending]));
    res.json({ totals: Object.fromEntries(totals), groups, publishedCourses, recent, pending });
  });

  app.get('/api/admin/content/:group', async (req, res) => {
    const { group } = req.params;
    if (!groups.includes(group)) throw errorStatus(404, 'Content group not found.');
    const filter = retiredInstructorSlots[group] ? { group, _id: { $nin: retiredInstructorSlots[group] } } : { group };
    const items = await content.find(filter, { projection: { record: 1, published: 1, revision: 1, _id: 0 } }).sort({ order: 1, _id: 1 }).toArray();
    const profiles = group === 'courses' ? await content.find({ group: 'instructors' }, { projection: { _id: 0, 'record.id': 1, 'record.name': 1, published: 1 } }).sort({ order: 1 }).toArray() : undefined;
    res.json({ items, template: seed[group][0], fixed: fixedGroups.has(group), profiles });
  });

  app.patch('/api/admin/courses/:id/public-instructor', async (req, res) => {
    const { id } = req.params;
    const { profileId } = req.body ?? {};
    if (profileId !== null && (typeof profileId !== 'string' || !idPattern.test(profileId) ||
      !await content.findOne({ _id: 'instructors/' + profileId, published: true }, { projection: { _id: 1 } }))) {
      throw badRequest('Select a published trainer profile.');
    }
    const result = await content.updateOne({ _id: 'courses/' + id }, {
      $set: { 'record.instructorProfile': profileId }, $inc: { revision: 1 },
    });
    if (!result.matchedCount) throw errorStatus(404, 'Course not found.');
    invalidatePublicCache();
    res.json({ instructorProfile: profileId });
  });

  app.put('/api/admin/content/:group/:id', async (req, res) => {
    const { group, id } = req.params;
    if (!groups.includes(group)) throw errorStatus(404, 'Content group not found.');
    if (!idPattern.test(id) || id.length > 100 || typeof req.body?.published !== 'boolean') throw badRequest('Enter a valid slug and publishing state.');
    const _id = group + '/' + id;
    const previous = await content.findOne({ _id });
    const fixed = fixedGroups.has(group);
    if (fixed && !previous) throw errorStatus(404, 'This item cannot be added.');
    const record = cleanRecord(group, id, req.body.record, previous?.record);
    if (group === 'courses' && record.instructorProfile && !await content.findOne({ _id: 'instructors/' + record.instructorProfile }, { projection: { _id: 1 } })) {
      throw badRequest('Select a valid public trainer profile.');
    }
    const published = fixed || req.body.published;
    const revision = (previous?.revision || 0) + 1;
    if (previous) {
      if (req.body.revision !== (previous.revision || 0)) throw errorStatus(409, 'This item changed. Reload it before saving.');
      const match = previous.revision ? { revision: previous.revision } : { revision: { $exists: false } };
      const result = await content.updateOne({ _id, ...match }, { $set: { record, published, revision } });
      if (!result.matchedCount) throw errorStatus(409, 'This item changed. Reload it before saving.');
    } else {
      if (req.body.revision !== null) throw errorStatus(409, 'This item changed. Reload it before saving.');
      try {
        await content.insertOne({ _id, group, record, order: Date.now(), published, revision });
      } catch (error) {
        if (error.code === 11000) throw errorStatus(409, 'An item with that slug already exists.');
        throw error;
      }
    }
    invalidatePublicCache();
    res.json({ record, published, revision });
  });

  app.get('/api/admin/inbox/:kind', async (req, res) => {
    const { kind } = req.params;
    if (!Object.hasOwn(inboxes, kind)) throw errorStatus(404, 'Inbox not found.');
    const page = Math.max(1, Math.min(10000, Math.trunc(Number(req.query.page)) || 1));
    const projection = kind === 'users' ? { name: 1, email: 1, role: 1, createdAt: 1 } : undefined;
    const cursor = db.collection(inboxes[kind]).find({}, { projection });
    const items = await cursor.sort({ createdAt: -1, _id: -1 }).skip((page - 1) * 25).limit(26).toArray();
    res.json({ items: items.slice(0, 25), page, hasNext: items.length > 25, statuses: ['newsletter', 'users'].includes(kind) ? [] : statuses });
  });

  app.patch('/api/admin/inbox/:kind/:id', async (req, res) => {
    const { kind, id } = req.params;
    if (!['enrollment', 'demo', 'contact'].includes(kind)) throw errorStatus(404, 'Inbox not found.');
    if (!ObjectId.isValid(id) || !statuses.includes(req.body?.status)) throw badRequest('Enter a valid submission and status.');
    const result = await db.collection(inboxes[kind]).updateOne({ _id: new ObjectId(id) }, { $set: { status: req.body.status, updatedAt: new Date() } });
    if (!result.matchedCount) throw errorStatus(404, 'Submission not found.');
    res.json({ ok: true });
  });
}
