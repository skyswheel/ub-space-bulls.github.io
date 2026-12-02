// Facts and links used across the site. Most come from the 2026–2027
// Sponsorship Package; update them here and every page picks them up.

export const site = {
  name: 'Space Bulls',
  tagline: 'The University at Buffalo Mars rover team',
  description:
    'Space Bulls is an interdisciplinary student team at the University at Buffalo that designs, manufactures, and operates a Mars rover for the University Rover Challenge.',
  email: 'ub.robotics@gmail.com',
  instagram: { handle: '@ubspacebulls', url: 'https://instagram.com/ubspacebulls/' },
  linkedin: { handle: 'UB Space Bulls', url: 'https://www.linkedin.com/company/university-at-buffalo-space-bulls/' },
  github: 'https://github.com/UB-Space-Bulls',
  // Public invite, also listed on our UBLinked page.
  discord: 'https://discord.gg/7SYWykNHVG',
  // Our parent club, UB Robotics, on UBLinked (UB's student org directory).
  ublinked: 'https://buffalo.campuslabs.com/engage/organization/ubr',
  sponsorForm:
    'https://forms.cloud.microsoft/Pages/ResponsePage.aspx?id=ikpGlu34sUCZ4l9rUKICUD1QV4pL_pdDut-RocXaqQtUMUpHWlNQQTNYRTdPN1FLMDlDMk9FMFBLWi4u',
  sponsorPackage: 'space-bulls-sponsorship-package.pdf',
  // The Contact page form sends to this Google Form. Responses show up in the
  // form's Responses tab. If you add, remove, or recreate a question, the entry
  // IDs change: open the form, View page source, and search for the question.
  contactForm: {
    id: '1FAIpQLSfwoOc3PbHbqguxBFmQG6-MZxB2E_a4iikN0TZ-SPJ_0Z0X3w',
    fields: {
      name: 'entry.772881411',
      email: 'entry.1096373015',
      subject: 'entry.1983207596',
      message: 'entry.666052400',
    },
  },
  // Shown in the "Build a Mars rover with us" band at the bottom of the home page.
  meetings: {
    // Times change each semester, so the site points to Discord instead.
    when: 'Times are posted in our Discord',
    where: '412 and 416 Bonner Hall, University at Buffalo North Campus',
  },
};

// Background photos for the top of the home page. With two or more they fade
// from one to the next every few seconds. Use wide photos, at least 2000px across.
// Add position: 'center 30%' to a photo to change which part stays in view.
// Add a team ID here when its profile has been reviewed and is ready to publish.
// Unlisted teams still link to their card on /teams/.
export const publishedTeamIds: string[] = [];
export const isTeamPublished = (id: string) => publishedTeamIds.includes(id);

export const heroPhotos = [
  { src: 'images/photos/rover-lab-wide.jpg', alt: 'The Space Bulls rover in the lab with its robotic arm raised' },
  { src: 'images/photos/cad-review.jpg', alt: 'Members reviewing a 3D-printed gripper next to its CAD model' },
  { src: 'images/photos/rover-rocks.jpg', alt: 'The rover climbing a pile of rocks at a field test' },
];

export const chief = {
  name: 'June Bang',
  role: 'Chief Engineer',
  note: 'Technical direction and project management',
  photo: 'images/people/june-bang.jpg',
  major: 'Mechanical and Aerospace Engineering, 3rd year',
  email: '[email@buffalo.edu]',
  linkedin: 'https://www.linkedin.com/in/june-bang/',
};

export const stats = [
  { value: '2024', label: 'Founded' },
  { value: '60+', label: 'Members' },
  // 8 subteams, plus Manipulation and Operations & Outreach, which aren't split further.
  { value: '10', label: 'Subteams' },
  { value: '100%', label: 'Student designed and built' },
];

export const disciplines = ['Mechanical', 'Aerospace', 'Computer Science', 'Computer Engineering', 'Electrical', 'Biochemistry'];
export const workshops = ['CAD', '3D printing', 'Systems engineering', 'ROS 2'];

// History. Only things that actually happened — add to this as the team grows.
export const timeline = [
  { when: 'Fall 2024', what: 'Space Bulls founded at the University at Buffalo.' },
  { when: '2025', what: 'Field tested our first rover.' },
  { when: '2026', what: 'Submitted our first University Rover Challenge System Acceptance Review.' },
  { when: '2026–27', what: 'Working toward our first URC finals.' },
];

export const ahead = [
  'Compete in our first URC finals',
  'Expand hands-on training across every subteam',
  'Grow K–12 STEM outreach across the Buffalo area',
  'Build lasting sponsor and industry partnerships',
];

export const missions = [
  { name: 'Science', body: 'Search a site for evidence of past or present life.' },
  { name: 'Extreme Delivery', body: 'Deliver equipment to astronauts across rugged terrain.' },
  { name: 'Equipment Servicing', body: 'Operate tools and controls built for human hands.' },
  { name: 'Autonomous Navigation', body: 'Navigate a course with no human driving input.' },
];
