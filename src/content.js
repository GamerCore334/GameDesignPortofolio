export const portfolio = {
  name: 'Saad Ahmed',
  role: 'Game Designer',
  intro: 'Gameplay mechanics, level design, and Unity prototyping.',
  bio: 'I’m Saad Ahmed, a game designer and BS Software Engineering student at Superior University. I prototype mechanics and levels in Unity and C#.',
  skills: ['Gameplay mechanics', 'Level design', 'Unity / C# prototyping'],
  processIntro: 'Little Town Learning moved from a quiz to a grocery-list mission. Here’s how the player’s task changed.',
  processBefore: 'Before · Answer a quiz',
  processAfter: 'After · Shop from a list (concept illustration)',
  archiveIntro: 'Earlier Unity projects, from input and scoring experiments to themed 2D levels and 3D movement.',
  contactIntro: 'Have a game project, collaboration, or opportunity in mind? Tell me what you’re working on.',
  email: 'saad22oct2006@gmail.com',
  linkedin: 'https://www.linkedin.com/in/saad-ahmed-profile',
  resume: 'https://predeploy-8fdce9a3-saadgames-x8ddpaua-6zgdhrgtopmkry64.manus.space/manus-storage/Saad_Ahmed_Resume_df459752.pdf',
}

export const projects = [
  {
    id: 'lucky-number',
    title: 'Save Your Lucky Number',
    role: 'Solo Unity jam game',
    color: 'coral',
    image: 'lucky-select.webp',
    alt: 'The game’s planet selection screen shows planets numbered one through nine.',
    caption: 'Game capture',
    design: 'Choose a numbered planet, then dash into it to knock it clear of enemies. The impact sends out a shockwave.',
    reason: 'An invincible ship lets the player take risks. The planet takes damage, so positioning and rescue matter.',
    next: 'I’d build on peer feedback by testing a matching-number interaction in a future prototype. It’s a proposed change for the next iteration.',
    action: { href: 'https://saadiiigames.itch.io/save-your-lucky-number', label: 'Play the jam build' },
  },
  {
    id: 'find-the-difference',
    title: 'Find the Difference',
    role: 'Puzzle design and Unity editor',
    color: 'periwinkle',
    image: 'difference-concept.webp',
    alt: 'Two illustrated rooms with a changed lamp and cushion circled in the second room.',
    caption: 'Concept illustration',
    design: 'I designed puzzles around paired scenes and built the Unity level editor used to author them.',
    reason: 'The editor made the two halves of each puzzle editable inside Unity.',
    next: 'I’d compare how readily players spot color changes and shape changes on smaller screens.',
  },
  {
    id: 'little-town-learning',
    title: 'Little Town Learning',
    role: 'Game design · team project',
    color: 'paper',
    image: 'town-concept.webp',
    alt: 'An illustrated grocery shop beside a list with apples, carrots, and milk.',
    caption: 'Concept illustration',
    design: 'I helped the team replace a quiz with a mission where players shop from a grocery list.',
    reason: 'The list gives players an objective they carry out by choosing items in town.',
    next: 'I’d watch whether players can start and finish the mission without prompting.',
    action: { href: '#process', label: 'See the design change' },
  },
]

export const gameplayClips = [
  { title: 'Orbital Drift', poster: 'clips/orbital-drift.webp', video: 'clips/orbital-drift.mp4', color: 'periwinkle' },
  { title: 'Mosslight Run', poster: 'clips/mosslight-run.webp', video: 'clips/mosslight-run.mp4', color: 'lime' },
  { title: 'Neon Slalom', poster: 'clips/neon-slalom.webp', video: 'clips/neon-slalom.mp4', color: 'coral' },
]

export const archive = [
  {
    name: 'Sword Hit',
    image: 'sword-hit.webp',
    alt: 'Sword Hit’s title, level selection, and two themed action levels.',
    description: 'A 2D action game with ten levels across themes including Void, Crystal, Space, and Desert.',
  },
  {
    name: 'Ball Runner',
    image: 'ball-runner.webp',
    alt: 'Four Android game screens with different 3D obstacle courses.',
    description: 'A Unity runner for Android. I built five 3D levels and prototyped ball movement, camera controls, and obstacles with ProBuilder and Splines.',
  },
  {
    name: 'Tap-Counter',
    image: 'tap-counter.webp',
    alt: 'A collage of colorful Tap-Counter screens with timers and scores.',
    description: 'A first Unity project about tapping for a high score, built to learn input, UI, and animation.',
  },
  {
    name: 'Dino Run Game',
    image: 'dino-run.webp',
    alt: 'Title, gameplay, and game-over screens for the illustrated dinosaur runner.',
    description: 'A 2D runner with animated dinosaur characters, physics colliders, and a scoring system.',
  },
  {
    name: 'Flappy Bird',
    image: 'flappy-bird.webp',
    alt: 'The title and game-over screens of a green bird game with pipe obstacles.',
    description: 'A Unity practice project for parallax scrolling, 2D physics, and game logic.',
  },
  {
    name: 'Brick Breaker',
    image: 'brick-breaker.webp',
    alt: 'Level selection and two stages with different brick layouts above a ball and paddle.',
    description: 'A Unity 2D paddle-and-ball game with progressive difficulty and reusable brick layouts.',
  },
]
