const CATEGORIES = Object.freeze([
  'Academic guidance', 'Exams & records', 'Student Affairs', 'Financial guidance',
  'Wellbeing', 'Accessibility', 'IT & library', 'Transport', 'Facilities & maintenance',
  'Career development', 'General enquiry',
  'Classroom', 'Laboratory', 'Furniture', 'Electricity', 'Internet'
]);
const STATUSES = Object.freeze(['Received', 'In review', 'Referred', 'Waiting on student', 'Resolved', 'Closed']);
const PRIORITIES = Object.freeze(['Low', 'Normal', 'Urgent']);

function validateComplaint(input = {}) {
  const values = {
    studentName: String(input.studentName ?? '').trim(),
    studentEmail: String(input.studentEmail ?? '').trim().toLowerCase(),
    category: String(input.category ?? '').trim(),
    location: String(input.location ?? '').trim(),
    priority: String(input.priority ?? 'Normal').trim(),
    title: String(input.title ?? '').trim(),
    description: String(input.description ?? '').trim(),
    consent: input.consent === true || input.consent === 'on' || input.consent === 'true'
  };
  const errors = {};
  if (values.studentName.length < 2 || values.studentName.length > 80) errors.studentName = 'Enter a name between 2 and 80 characters.';
  if (values.studentEmail.length > 120 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.studentEmail)) errors.studentEmail = 'Enter a valid email address.';
  if (!CATEGORIES.includes(values.category)) errors.category = 'Choose a support area from the list.';
  if (values.location.length > 120) errors.location = 'Keep the location under 120 characters.';
  if (!PRIORITIES.includes(values.priority)) errors.priority = 'Choose a valid urgency.';
  if (values.title.length < 5 || values.title.length > 120) errors.title = 'Enter a title between 5 and 120 characters.';
  if (values.description.length < 20 || values.description.length > 1500) errors.description = 'Describe what support you need in 20 to 1,500 characters.';
  if (!values.consent) errors.consent = 'Please confirm that you understand how your information will be used.';
  return { valid: Object.keys(errors).length === 0, errors, values };
}
function validateStatus(status) { return STATUSES.includes(status); }
module.exports = { CATEGORIES, STATUSES, PRIORITIES, validateComplaint, validateStatus };
