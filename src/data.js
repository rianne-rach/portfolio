// All of the site's content lives here, so updating the portfolio means
// editing this file only.

export const profile = {
  name: 'Rachelann Engelsma',
  first: 'Rachelann',
  last: 'Engelsma',
  tagline: 'Building systems by day, interpreting the score by night.',
  lede: 'Two languages: one for machines, one for meaning.',
  email: 'rachengelsma@gmail.com',
  linkedin: 'https://www.linkedin.com/in/rachelann-engelsma-23061438a',
  github: 'https://github.com/rianne-rach',
  resume: '/Engelsma_Resume.pdf',
  school: 'Grand Valley State University',
  degree: 'B.S. Software Engineering',
  focus: 'Intelligent Systems',
  minor: 'Music, Voice',
  grad: 'May 2028',
  gpa: '3.8',
  language: 'Dutch (advanced)',
}

export const about = [
  "I'm Rachelann, a Software Engineering student at Grand Valley State University focusing on Intelligent Systems, with a minor in voice. I love two very different kinds of systems: the ones you build in code, and the ones composers spent centuries perfecting on the page.",
  'I started piano at five, long before I wrote a line of code. Music has been the constant through theory classes, ensemble rehearsals and competition stages. I began formal voice study in August 2025 after auditioning at GVSU, proof that it\'s never too late to add a new language to your stack.',
  "I believe in exploring boldly and failing loudly. Whether I'm debugging a program or preparing a Baroque aria, I'm drawn to the same thing: understanding why something works the way it does, and then making it better.",
]

export const skills = {
  languages: ['Python', 'C', 'JavaScript'],
  web: ['React', 'HTML', 'CSS'],
  platforms: ['Azure', 'Microsoft 365', 'REST APIs', 'Git'],
  systems: ['Linux', 'macOS'],
  concepts: ['API integration', 'AI agent development', 'Data structures & algorithms', 'Object-oriented programming', 'File systems', 'Graph algorithms', 'Dynamic programming'],
  music: ['Voice', 'Piano', 'Music theory', 'Violin'],
}

export const experience = [
  {
    role: 'IT Intern',
    org: 'Puritan Reformed Theological Seminary',
    place: 'Grand Rapids, MI',
    when: 'Oct 2025 – Present',
    tag: 'IT',
    points: [
      'Collaborate with the IT, Software Development and Global Teams departments to support faculty, staff and students',
      "Developed a dashboard that consolidates data from the seminary's core software systems for executive leadership",
      'Configured AI agents for internal use and trained staff on them',
      'Built internal web pages for students and staff',
    ],
  },
  {
    role: 'Mentor & Tutor',
    org: 'GVSU College of Computing',
    place: 'Allendale, MI',
    when: 'Aug 2025 – May 2026',
    tag: 'Teaching',
    points: ['Mentored incoming freshmen through monthly meetings', 'Tutored students at the CIS Success Center'],
  },
  {
    role: 'Caregiver',
    org: 'Private family',
    place: 'Allendale, MI',
    when: 'Aug 2025 – Present',
    tag: 'Care',
    points: ['Provide in-home care for a family of three young children'],
  },
  {
    role: 'Event Staff',
    org: 'Studio D2D & Decorate Your Way Events',
    place: 'Grand Rapids, MI',
    when: 'Nov 2024 – Present',
    tag: 'Events',
    points: ['Set up and clean up wedding ceremonies and receptions, wait tables and close the venue'],
  },
  {
    role: 'Trainer · Team Lead · Training Lead · Inventory Manager',
    org: 'Chick-fil-A',
    place: 'Walker, MI',
    when: 'Oct 2021 – Present',
    tag: 'Leadership',
    points: [
      'Trainer (Oct 2021 – Present)',
      'Training Lead (Mar 2022 – Aug 2023): designed and ran the training program and weekly training schedule; completed interviews, orientations and promotions',
      'Team Lead (Aug 2022 – Aug 2023): managed shifts, openings and closings',
      'GVSU Athletics Inventory Manager (Aug 2022 – Nov 2025): coordinated catering at football games',
    ],
  },
]

// Projects appear as app icons; `glyph` is drawn on the icon.
export const projects = [
  {
    id: 'dacapo', name: 'Da Capo', featured: true, glyph: 'D.C.', colors: ['#ff5c93', '#ff9f0a'],
    stack: ['React', 'Web Audio', 'three.js'],
    blurb: 'A music practice app that builds timed practice sessions from your repertoire and an upcoming concert date, with a metronome, progress tracking, and a 3-D goose who lives on the home screen.',
    link: 'https://github.com/rianne-rach/da_capo',
  },
  {
    id: 'ttr', name: 'Ticket to Ride', glyph: '⇢', colors: ['#30d158', '#0a84ff'], stack: ['Python', 'Graph algorithms'],
    blurb: "A graph-based Ticket to Ride. Dijkstra's algorithm finds the shortest path and a depth-first search finds the longest route; it scored 100% on both test cases.",
  },
  {
    id: 'claude', name: 'Claude Agent', glyph: '✳', colors: ['#d97757', '#f0b07a'], stack: ['Python', 'Anthropic API'],
    blurb: 'An AI chatbot built on the Claude API, exploring prompt engineering, API calls and conversational design.',
  },
  {
    id: 'chess', name: 'Chess', glyph: '♞', colors: ['#3a3a3c', '#8e8e93'], stack: ['Python'],
    blurb: 'A working chess game with piece movement rules, turn management and board state tracking.',
  },
  {
    id: 'auditor', name: 'File System Auditor', glyph: '⌘', colors: ['#5e5ce6', '#64d2ff'], stack: ['Python', 'Linux'],
    blurb: 'Audits a file system for permissions, sizes and structure: a practical systems tool for Linux.',
  },
  {
    id: 'shooter', name: 'Space Shooter', glyph: '✦', colors: ['#1c1c3c', '#bf5af2'], stack: ['Python'],
    blurb: 'A 2-D arcade game with sprite movement, collision detection and a game loop.',
  },
  {
    id: 'doom', name: 'Doom Scroll', glyph: '∞', colors: ['#ff375f', '#ff9f0a'], stack: ['Python'],
    blurb: 'A tongue-in-cheek social feed simulator about UI flow, data structures and the psychology of infinite scroll.',
  },
  {
    id: 'poker', name: 'Poker Dice', glyph: '⚄', colors: ['#ff453a', '#ffd60a'], stack: ['Python', 'C'],
    blurb: 'Simulates poker dice with scoring logic, tracking hand combinations and tallying results.',
  },
  {
    id: 'lottery', name: 'Lottery Sim', glyph: '%', colors: ['#ffd60a', '#30d158'], stack: ['Python', 'C'],
    blurb: 'A lottery simulation using random number generation to explore probability and loop logic.',
  },
  {
    id: 'airfare', name: 'Airfare', glyph: '✈', colors: ['#0a84ff', '#64d2ff'], stack: ['Python', 'C'],
    blurb: 'Calculates airfare from user input: an early exercise in input handling, conditionals and formatted output.',
  },
]

export const ensembles = [
  {
    name: 'Calvin Oratorio Society', kind: 'Oratorio · Calvin University', where: 'Grand Rapids, MI', who: 'Dr. Mark Stover, conductor',
    text: "A large community chorus of Calvin students, alumni and community members. It performs Handel's Messiah every December, a tradition now more than 106 years running.",
    since: 'Aug 2023 – Present', link: 'https://calvin.edu/academics/school-humanities-arts-and-social-sciences/music/ensembles/oratorio-chorus',
  },
  {
    name: 'Anima Vocal Ensemble', kind: 'Vocal Ensemble · GVSU', where: 'Allendale, MI', who: 'Dr. Charles Norris, conductor',
    text: "GVSU's vocal ensemble in the Department of Music, Theatre and Dance, singing a broad choral repertoire alongside the University Arts Chorale.",
    link: 'https://www.gvsu.edu/mtd/choral-ensembles-42.htm',
  },
  {
    name: 'Heritage Voices', kind: 'Church Choir', where: 'Weekly rehearsals', who: 'Two concerts a year',
    text: 'A welcoming church choir that draws singers from across the community.',
  },
]

// Newest first within each term. `added` marks pieces new since the last site.
export const repertoire = [
  { title: 'They Just Keep Moving the Line', composer: 'Marc Shaiman', credit: 'lyrics: Marc Shaiman & Scott Wittman', dates: 'b. 1959', type: 'Musical Theatre', term: 'Fall 2026', added: true },
  { title: 'La chèvre du Thibet', composer: 'Francis Poulenc', credit: 'Le Bestiaire · text: Guillaume Apollinaire', dates: '1899–1963', type: 'Art Song', term: 'Fall 2026', added: true, lang: 'fr' },
  { title: 'Loveliest of Trees', composer: 'John Duke', credit: 'text: A. E. Housman', dates: '1899–1984', type: 'Art Song', term: 'Fall 2026', added: true },
  { title: 'O cessate di piagarmi', composer: 'Alessandro Scarlatti', credit: 'libretto: Nicola Minato', dates: '1660–1725', type: 'Aria', term: 'Winter 2026', lang: 'it' },
  { title: 'When I Have Heard Young Maids Complaining', composer: 'Henry Purcell', credit: 'libretto: Elkanah Settle', dates: '1659–1695', type: 'Aria', term: 'Winter 2026' },
  { title: 'This Little Rose', composer: 'William Roy', credit: 'text: Emily Dickinson', dates: '1928–2003', type: 'Art Song', term: 'Winter 2026' },
  { title: 'Dolce scherzar', composer: 'Giacomo Antonio Perti', dates: '1661–1756', type: 'Art Song', term: 'Fall 2025', lang: 'it' },
  { title: 'Come Thou Fount of Every Blessing', composer: 'Robert Robinson', credit: 'arr. Rich Walters', type: 'Hymn', term: 'Fall 2025' },
  { title: 'The Porcupine', composer: 'A. Walter Kramer', credit: 'text: Burgess Johnson', dates: '1890–1969', type: 'Art Song', term: 'Fall 2025' },
]

export const videos = [
  { id: '1vGa8WeVvrc', title: 'GVSU Choirs Concert 2', note: 'Anima Vocal Ensemble · Fall 2025' },
  { id: 'XFDRlj2l5s4', title: 'Opera Scenes and Choruses', note: 'Anima Vocal Ensemble · 2025–26' },
  { id: 'NEneIJejfWE', title: 'Anima & Varsity Glee Club Spring Concert', note: 'Anima Vocal Ensemble · Spring 2026' },
]

// Music study drawn as a git history: one branch per instrument, oldest first.
export const lessons = {
  piano: [
    { who: 'Amy Johnson', what: 'Private lessons', when: 'Age 5', text: 'My first piano teacher: foundational technique and musicianship from the ground up.' },
    { who: 'Marie Vandenberg', what: 'Private lessons', when: 'Continuing study', text: 'Built repertoire and performance skills before a planned break.' },
    { who: 'Stella Royce Piano Camp', what: 'Summer program', when: 'Intensive', text: 'An intensive summer program in performance, theory and musicianship.' },
    { who: 'Sonata Sonatina Festival', what: 'Festival', when: 'Annual', text: 'Performed prepared repertoire in a competitive festival setting, year after year.' },
    { who: 'Piano SAT', what: 'Assessment', when: 'Testing', text: 'A standardized assessment of technical and musical achievement.' },
    { who: 'Dr. Helen Marlais', what: 'Masterclass ×3', when: 'In person', text: 'Three masterclasses with the nationally recognized pedagogue and author of the Succeeding at the Piano and In Recital series.' },
    { who: 'Mei Lin Wooden', what: 'Private lessons', when: 'Returning study', text: 'Came back to piano after a break to keep advancing repertoire and technique.' },
  ],
  violin: [
    { who: 'Leanne King', what: 'Private lessons', when: 'First teacher', text: 'Foundational bowing technique, posture and early repertoire.' },
    { who: 'Lucy Spinner', what: 'Private lessons', when: '5 years total', text: 'Advanced technique; recitals and school orchestra across five years of study.' },
  ],
  voice: [
    { who: 'Dr. Kathryn Stieler', what: 'Applied voice', when: 'Aug 2025 – Present', text: "Applied voice at GVSU's Department of Music, Theatre and Dance, after auditioning in August 2025." },
    { who: 'Emily Scott', what: 'Belting lesson', when: 'One lesson', text: 'A private lesson on belting with an opera and musical theatre performer who teaches voice at Slippery Rock University.' },
    { who: 'Dr. Andrew Lenhart', what: 'Vocal coaching', when: 'Coaching', text: 'Coachings on musicianship and interpretation alongside applied study.' },
  ],
}

export const volunteering = [
  { role: 'Sunday School Teacher', org: 'Heritage Hill', when: 'Jul 2025 – Present', text: 'Plan and teach weekly classes for young students.' },
  { role: 'Board Member', org: "Dean's Student Advisory Council", when: 'Aug 2025 – May 2026', text: 'Represent students to the College of Computing and give feedback on its initiatives.' },
  { role: 'Chorister', org: 'Calvin Oratorio Society: Messiah', when: 'Aug 2023 – Present', text: "Sing Handel's Messiah every December with a 100-year-old community tradition." },
  { role: 'Camp Leader', org: 'Heritage Youth Camp', when: 'May – Jul 2025', text: 'Led activities and supported campers through a summer of community and mentorship.' },
  { role: 'Teacher Placement', org: 'Burton Elementary School', when: 'Jan – Apr 2025', text: 'Supported classroom instruction and worked directly with students.' },
]
