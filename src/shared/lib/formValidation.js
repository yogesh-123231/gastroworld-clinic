const limits = {
  source: 8, email: 254, name: 120, phone: 40, subject: 160, message: 180,
  reason: 1000, firstVisit: 3, date: 10, hours: 2, minutes: 2, ampm: 2,
};

const fields = {
  contact: ['source', 'email', 'name', 'phone', 'subject', 'message'],
  appointment: ['email', 'name', 'phone', 'firstVisit', 'date', 'hours', 'minutes', 'ampm', 'reason'],
  subscribe: ['email'],
};

export function validateForm(type, input) {
  if (!Object.hasOwn(fields, type) || !input || typeof input !== 'object' || Array.isArray(input) || input.website) {
    return 'Invalid request.';
  }
  for (const [key, value] of Object.entries(input)) {
    if (key === 'website' && value === '') continue;
    if (!fields[type].includes(key) || typeof value !== 'string' || value.length > limits[key]) {
      return 'Please check the form fields and their lengths.';
    }
  }
  const data = Object.fromEntries(fields[type].map(key => [key, input[key]?.trim() || '']));
  if (data.source && !['contact', 'homepage'].includes(data.source)) return 'Invalid request.';
  if (!data.email || (type !== 'subscribe' && !data.name) ||
      (type === 'contact' && !data.message) || (type === 'appointment' && (!data.phone || !data.date))) {
    return 'Please fill all required fields.';
  }
  if (!/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(data.email)) return 'Please enter a valid email address.';
  if (data.phone && (!/^\+?[\d ().-]+$/.test(data.phone) || !/^\d{7,15}$/.test(data.phone.replace(/\D/g, '')))) {
    return 'Please enter a valid phone number.';
  }
  if (type === 'appointment') {
    const today = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata' }).format(new Date());
    const date = new Date(data.date);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(data.date) || isNaN(date.getTime()) ||
        date.toISOString().slice(0, 10) !== data.date || data.date < today) {
      return 'Please choose a valid appointment date from today onwards.';
    }
    if (data.firstVisit && !['Yes', 'No'].includes(data.firstVisit)) return 'Please check your first visit selection.';
    if ((data.ampm && !['AM', 'PM'].includes(data.ampm)) ||
        ((data.hours || data.minutes) && (!/^(0?[1-9]|1[0-2])$/.test(data.hours) ||
          !/^[0-5]?\d$/.test(data.minutes) || !data.ampm))) {
      return 'Please enter a complete time or leave both time fields blank.';
    }
  }
  return null;
}
