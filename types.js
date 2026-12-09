export const TYPES = [
  { id: 'scholarship', label: 'Scholarships', singular: 'Scholarship', blurb: 'Funding for fees, living costs and research. Check eligibility before you gather documents.' },
  { id: 'internship', label: 'Internships', singular: 'Internship', blurb: 'Short placements to build experience, from summer research to industry projects.' },
  { id: 'job', label: 'Fresher jobs', singular: 'Fresher job', blurb: 'Entry-level roles and graduate programmes that do not ask for prior experience.' },
  { id: 'course', label: 'Free learning', singular: 'Free course', blurb: 'Courses and learning paths that cost nothing to start.' },
  { id: 'competition', label: 'Competitions', singular: 'Competition', blurb: 'Hackathons, essay prizes and contests with a closing date.' },
];
export const typeOf = (id) => TYPES.find((t) => t.id === id);
