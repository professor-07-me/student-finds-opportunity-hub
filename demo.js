import { isoIn } from '../lib/dates';

// DEMONSTRATION DATA ONLY. Every entry is fictional, has no source or application link,
// and is never marked verified. Real listings come from Supabase.
const base = { is_demo: true, status: 'active', source_url: null, apply_url: null, verified_on: null };
const e = 'Demo entry for layout and testing. This is not a real opportunity.';

export const DEMO = [
  { id: 'demo-1', type: 'scholarship', title: 'Example Merit Scholarship for First-Year Students', organization: 'Example Foundation', deadline: isoIn(4), description: e + ' Covers tuition for one academic year.', eligibility: 'Enrolled in the first year of an undergraduate degree.' },
  { id: 'demo-2', type: 'internship', title: 'Example Summer Research Internship', organization: 'Example Institute', deadline: isoIn(9), description: e + ' An eight-week placement in a research lab.', eligibility: 'Second or third-year students in science or engineering.' },
  { id: 'demo-3', type: 'job', title: 'Example Graduate Trainee Programme', organization: 'Example Company', deadline: isoIn(21), description: e + ' A twelve-month rotation across three teams.', eligibility: 'Graduating this year. No prior experience needed.' },
  { id: 'demo-4', type: 'course', title: 'Example Introduction to Data Analysis', organization: 'Example Open Learning', deadline: null, description: e + ' A self-paced course with no enrolment deadline.', eligibility: 'Open to everyone.' },
  { id: 'demo-5', type: 'competition', title: 'Example National Hackathon', organization: 'Example Tech Society', deadline: isoIn(13), description: e + ' A 36-hour team event with a prize pool.', eligibility: 'Teams of two to four enrolled students.' },
  { id: 'demo-6', type: 'scholarship', title: 'Example Need-Based Grant', organization: 'Example Trust', deadline: isoIn(33), description: e + ' A one-time grant towards living costs.', eligibility: 'Family income below the published threshold.' },
  { id: 'demo-7', type: 'internship', title: 'Example Policy Fellowship', organization: 'Example Think Tank', deadline: isoIn(2), description: e + ' A three-month fellowship in a policy team.', eligibility: 'Final-year or postgraduate students.' },
  { id: 'demo-8', type: 'competition', title: 'Example Essay Prize', organization: 'Example Writers Circle', deadline: isoIn(27), description: e + ' A 2,000-word essay on a set theme.', eligibility: 'Students under 25.' },
  { id: 'demo-9', type: 'job', title: 'Example Associate Developer Role', organization: 'Example Software Ltd', deadline: isoIn(48), description: e + ' An entry-level engineering role.', eligibility: 'Computer science or related degree.' },
  { id: 'demo-10', type: 'scholarship', title: 'Example Women in Engineering Award', organization: 'Example Society', deadline: isoIn(-5), description: e + ' Shown here as a closed listing.', eligibility: 'Women enrolled in an engineering degree.' },
  { id: 'demo-11', type: 'internship', title: 'Example Internship That Asks for a Fee', organization: 'Example Agency', deadline: isoIn(15), status: 'flagged', description: e + ' Shown here as a flagged listing: real internships do not charge applicants.', eligibility: 'Not listed.' },
].map((o) => ({ ...base, ...o }));
