// Courses run online, in person at the Karachi campus, or both. Each enrolment and batch is one of the two.
const labels = { Online: 'Online', Onsite: 'In person', Both: 'Online & in person' };

export const formatLabel = mode => labels[mode || 'Onsite'] || mode;
export const courseFormats = mode => (mode || 'Onsite') === 'Both' ? ['Online', 'Onsite'] : [mode || 'Onsite'];
export const formatOptions = Object.entries(labels);
