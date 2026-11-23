// Add a project = add an object. All statuses are shown on /projects; "coming-soon" is also a homepage teaser.
// Optional (for future case-study pages): fullDescription, features[], challenges[], solutions[], caseStudyUrl, video.
// List only verified technologies. Leave year/image empty rather than guessing.
export const projects = [
  {
    id: 1,
    slug: "teamspace",
    title: "Teamspace",
    category: "Team Management Software",
    year: "",
    description: "Team management software, live on the web.",
    technologies: [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "FastAPI",
      "PostgreSQL",
    ],
    image: "",
    liveUrl: "https://teamspace-rmxd.onrender.com/",
    githubUrl: "https://github.com/Jelaance0o/teamSpace",
    status: "live",
  },
  {
    id: 2,
    slug: "dr-bandwar",
    title: "Bussiness Card",
    category: "Client Product",
    year: "",
    description: "A live client product, designed and built for the web.",
    technologies: [
      "React",
      "GSAP",
      "Lenis",
      "Framer Motion",
    ],
    image: "",
    liveUrl: "https://drbandwar.vercel.app/",
    githubUrl: "",
    status: "live",
  },
  {
    id: 3,
    slug: "moodify",
    title: "Moodify",
    category: "Coming Soon",
    year: "",
    description:
      "A mood-based music player that detects your emotions and recommends songs to match how you feel.",
    technologies: [],
    image: "",
    liveUrl: "",
    githubUrl: "https://github.com/Jelaance0o/moodify",
    status: "coming-soon",
  },
];
