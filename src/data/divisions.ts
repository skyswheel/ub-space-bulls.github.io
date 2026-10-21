// Divisions from the Space Bulls org chart: Chief Engineer → division leads →
// team leads → subteams. Each team file in src/content/teams/ names its division
// by `id`. Teams with no division (Operations & Outreach) are listed separately.

export interface Person {
  name: string;
  role: string;
  major?: string;
  email?: string;
  linkedin?: string;
  photo?: string;
}

export interface Division {
  id: 'systems' | 'science' | 'mechanical';
  name: string;
  summary: string;
  lead: Person;
}

export const divisions: Division[] = [
  {
    id: 'systems',
    name: 'Systems',
    summary: "The rover's electronics, power, communications and software.",
    lead: { name: 'Finn Tate', role: 'Systems Division Lead', major: 'Electrical Engineering, 2nd year', email: '[email@buffalo.edu]', linkedin: 'https://www.linkedin.com/in/finntate/', photo: 'images/people/finn-tate.jpg' },
  },
  {
    id: 'science',
    name: 'Science',
    summary: 'The science payload and the research and analysis behind it.',
    lead: { name: 'Rose Zambron', role: 'Science Division Lead', major: 'Physics and Mathematics, 3rd year', email: '[email@buffalo.edu]', linkedin: 'https://www.linkedin.com/in/rose-zambron-1b8348390/', photo: 'images/people/rose-zambron.jpg' },
  },
  {
    id: 'mechanical',
    name: 'Mechanical',
    summary: "The rover's arm, drivetrain and structure.",
    lead: { name: 'Patrick Amo', role: 'Mechanical Division Lead', major: 'Mechanical Engineering, 3rd year', email: '[email@buffalo.edu]', linkedin: 'https://www.linkedin.com/in/patrick-amo-037359438/', photo: 'images/people/patrick-amo.jpg' },
  },
];

export const divisionById = (id?: string) => divisions.find((d) => d.id === id);
