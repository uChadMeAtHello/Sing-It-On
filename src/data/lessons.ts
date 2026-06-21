// Curriculum: bite-sized (5–10 min) lessons grouped into modules.
// Some lessons embed a video from a real vocal coach (YouTube), and many
// include an interactive component (pitch tuner, warm-up player, breath timer).

export type Interactive =
  | { kind: 'pitch' }
  | { kind: 'breathing'; inhale: number; hold: number; exhale: number }
  | {
      kind: 'warmup'
      // Exercise played as reference tones. Pattern is semitone offsets from
      // the starting note; the whole pattern repeats, shifting up each round.
      startNote: string
      pattern: number[]
      rounds: number
      noteLen: number
      vowel: string
    }

export interface CoachVideo {
  youtubeId: string
  title: string
  coach: string
}

export interface LessonStep {
  title: string
  body: string
  tip?: string
}

export interface Lesson {
  id: string
  title: string
  emoji: string
  minutes: number
  level: 'Beginner' | 'Intermediate' | 'All levels'
  summary: string
  steps: LessonStep[]
  video?: CoachVideo
  interactive?: Interactive
}

export interface Module {
  id: string
  title: string
  blurb: string
  accent: string // tailwind gradient classes
  icon: string
  lessons: Lesson[]
}

export const MODULES: Module[] = [
  {
    id: 'foundations',
    title: 'Foundations',
    blurb: 'The building blocks every great singer relies on.',
    accent: 'from-brand-500 to-accent-pink',
    icon: 'Sparkles',
    lessons: [
      {
        id: 'find-your-voice',
        title: 'Find Your Voice',
        emoji: '🎤',
        minutes: 6,
        level: 'Beginner',
        summary:
          'A gentle first session to wake up your voice and feel how it works — no experience needed.',
        video: {
          youtubeId: 'jncS5Yceu48',
          title: 'Best Beginner Vocal Warm-Up (5 Min)',
          coach: 'Healthy Vocal Technique',
        },
        steps: [
          {
            title: 'Relax and check in',
            body: 'Roll your shoulders back, unclench your jaw, and take three slow breaths. Singing starts with a relaxed body — tension is the enemy of a free voice.',
            tip: 'Yawn on purpose. It opens your throat exactly the way singing wants it open.',
          },
          {
            title: 'Hum to feel resonance',
            body: 'With lips lightly together, hum a comfortable note. Feel the buzz on your lips and the front of your face. That buzzing is resonance — the sound vibrating efficiently.',
          },
          {
            title: 'Follow the coach',
            body: 'Play the video and sing along with the warm-up. Match what you hear, gently. The goal is ease, not volume.',
          },
        ],
      },
      {
        id: 'posture-power',
        title: 'Posture & Alignment',
        emoji: '🧍',
        minutes: 5,
        level: 'Beginner',
        summary:
          'Your body is your instrument. Learn the relaxed-tall posture that lets sound flow freely.',
        steps: [
          {
            title: 'Stack your alignment',
            body: 'Feet shoulder-width apart, knees soft (never locked), spine tall, chest comfortably open, chin level with the floor. Imagine a string lifting you from the crown of your head.',
          },
          {
            title: 'Drop the shoulders',
            body: 'Lift your shoulders up to your ears, then let them fall completely. That released position is where they should stay while you sing.',
            tip: 'Sing into a mirror for a week. Posture habits form fast when you can see them.',
          },
          {
            title: 'Test it',
            body: 'Sing a single sustained "ah" slumped over, then again standing tall. Notice how much steadier and fuller the tall version sounds.',
          },
        ],
      },
      {
        id: 'breath-support',
        title: 'Breathe Like a Singer',
        emoji: '🌬️',
        minutes: 7,
        level: 'Beginner',
        summary:
          'Breath is the fuel of singing. Train low, supported breathing with a guided breath pacer.',
        interactive: { kind: 'breathing', inhale: 4, hold: 4, exhale: 8 },
        steps: [
          {
            title: 'Breathe low',
            body: 'Place a hand on your belly. Breathe in so your hand moves out — not your shoulders up. This is diaphragmatic breathing: the deep, quiet breath singers use.',
          },
          {
            title: 'Use the breath pacer',
            body: 'Follow the animated guide below: inhale as it expands, hold, then release slowly on a steady "ss" sound as it contracts. A long, even exhale builds the control behind long phrases.',
            tip: 'A steady "ss" that never wavers means your support is steady too.',
          },
          {
            title: 'Connect to sound',
            body: 'Now swap the "ss" for a sung "ah" on the exhale. Keep the same low, supported feeling. That is breath support in action.',
          },
        ],
      },
    ],
  },
  {
    id: 'warmups',
    title: 'Daily Warm-Ups',
    blurb: 'Short routines to prep your voice before you sing.',
    accent: 'from-accent-cyan to-brand-400',
    icon: 'Flame',
    lessons: [
      {
        id: 'daily-workout',
        title: '10-Minute Daily Workout',
        emoji: '🔥',
        minutes: 10,
        level: 'All levels',
        summary:
          'A complete daily vocal workout you can return to every day. Build the habit, build the voice.',
        video: {
          youtubeId: '9dVW9E40-Gw',
          title: "Cheryl Porter's 10 Minute Daily Vocal Workout",
          coach: 'Cheryl Porter',
        },
        steps: [
          {
            title: 'Commit to daily reps',
            body: 'Like any muscle, your voice responds to consistent, gentle training. Ten minutes a day beats an hour once a week.',
          },
          {
            title: 'Follow along fully',
            body: 'Do every exercise in the video, even the silly-sounding ones. Lip rolls, sirens, and "bratty" sounds all train specific coordinations.',
            tip: 'Never push through pain or hoarseness. Warm-ups should feel good.',
          },
        ],
      },
      {
        id: 'lip-trills',
        title: 'Lip Trills & Sirens',
        emoji: '💧',
        minutes: 6,
        level: 'Beginner',
        summary:
          'The most forgiving warm-up there is. Play the reference tones and trill along to connect your range.',
        interactive: {
          kind: 'warmup',
          startNote: 'C3',
          pattern: [0, 2, 4, 2, 0],
          rounds: 8,
          noteLen: 0.45,
          vowel: 'brrr (lip trill)',
        },
        steps: [
          {
            title: 'Make the trill',
            body: 'Relax your lips and blow air through them so they flutter — like a motorboat "brrr". If it stalls, lightly support your cheeks with two fingers.',
          },
          {
            title: 'Trill the pattern',
            body: 'Press play below. The app plays a 5-note pattern that climbs higher each round. Lip-trill along, matching each pitch. The trill keeps your voice relaxed even up high.',
            tip: 'Stop a round early if it climbs past a comfortable note. Never strain for the top.',
          },
        ],
      },
      {
        id: 'humming-sirens',
        title: 'Humming Sirens',
        emoji: '〰️',
        minutes: 5,
        level: 'Beginner',
        summary:
          'Slide smoothly through your range on a hum to smooth out the breaks between registers.',
        interactive: {
          kind: 'warmup',
          startNote: 'G3',
          pattern: [0, 7, 0],
          rounds: 6,
          noteLen: 0.7,
          vowel: 'hmm (hum)',
        },
        steps: [
          {
            title: 'Hum and glide',
            body: 'Hum a low note, then slide smoothly up to a higher one and back down — like a gentle siren. Keep it connected, no jumps or cracks.',
          },
          {
            title: 'Match the reference',
            body: 'The app plays a low note, a higher note, and back. Glide between them on your hum, smoothing over any "break" you feel in the middle of your range.',
          },
        ],
      },
    ],
  },
  {
    id: 'pitch',
    title: 'Pitch & Ear Training',
    blurb: 'Hear it, match it, nail it. The heart of singing in tune.',
    accent: 'from-accent-lime to-accent-cyan',
    icon: 'Target',
    lessons: [
      {
        id: 'match-the-note',
        title: 'Match the Note',
        emoji: '🎯',
        minutes: 8,
        level: 'Beginner',
        summary:
          'Learn how to land on a pitch and confirm it with the live tuner using your own microphone.',
        video: {
          youtubeId: 'Of_axvJQ22s',
          title: 'How to Sing on Pitch — Ear Training for Singers',
          coach: 'Vocal Coach',
        },
        interactive: { kind: 'pitch' },
        steps: [
          {
            title: 'Watch the technique',
            body: 'The video breaks down why we go off pitch and how to hear a note before you sing it. "Audiate" — imagine the sound — before you make it.',
          },
          {
            title: 'Prove it with the tuner',
            body: 'Open the live tuner below, allow your mic, and sing a steady "ah". Watch the needle. Aim to keep it centered (green) on a single note for a few seconds.',
            tip: 'Sharp = too high, flat = too low. Adjust in tiny amounts until the needle centers.',
          },
        ],
      },
      {
        id: 'ear-training-singalong',
        title: 'Ear Training Sing-Along',
        emoji: '👂',
        minutes: 9,
        level: 'Beginner',
        summary:
          'A guided call-and-response session to strengthen the link between your ear and your voice.',
        video: {
          youtubeId: 'LF6Zl-Uu-Ls',
          title: 'Ear Training for Singers — Sing-Along Practice',
          coach: 'Vocal Coach',
        },
        steps: [
          {
            title: 'Listen, then echo',
            body: 'The coach sings a note or short phrase; you echo it back. This call-and-response is the fastest way to build accurate pitch matching.',
          },
          {
            title: 'Record yourself',
            body: 'Use your phone to record a minute of the sing-along. Play it back honestly. Hearing yourself is uncomfortable at first and incredibly useful.',
            tip: 'After the video, jump into the Pitch Studio and try the matching game to test what stuck.',
          },
        ],
      },
      {
        id: 'pitch-precision',
        title: 'Pitch Precision Challenge',
        emoji: '🏆',
        minutes: 7,
        level: 'Intermediate',
        summary:
          'No video — just you, your voice, and the live tuner. Hold notes dead-center to score.',
        interactive: { kind: 'pitch' },
        steps: [
          {
            title: 'Sustain and stabilize',
            body: 'Pick a comfortable note and sustain it. Your real goal here is steadiness: keep the needle centered without wobbling for as long as you can.',
          },
          {
            title: 'Work the edges',
            body: 'Now try your lowest comfortable note, then your highest. Notice where the needle gets harder to control — those are your growth areas.',
            tip: 'Head to the Pitch Studio to log your full vocal range once you find your low and high notes.',
          },
        ],
      },
    ],
  },
  {
    id: 'range',
    title: 'Range & Performance',
    blurb: 'Stretch higher, sing stronger, and perform with confidence.',
    accent: 'from-accent-amber to-accent-pink',
    icon: 'Rocket',
    lessons: [
      {
        id: 'expand-your-range',
        title: 'Expand Your Range',
        emoji: '🚀',
        minutes: 10,
        level: 'Intermediate',
        summary:
          'Safely reach higher notes by releasing tension and finding your mixed voice.',
        video: {
          youtubeId: 'UFVE9c0BJ64',
          title: 'Expand Your Vocal Range — Voice Lessons To The World',
          coach: 'New York Vocal Coaching',
        },
        steps: [
          {
            title: 'High notes come from release, not force',
            body: 'The instinct to "push" for high notes is exactly what blocks them. The video shows how to thin and release the sound to ascend freely.',
          },
          {
            title: 'Map your range',
            body: 'After warming up, find the lowest and highest notes you can sing comfortably and cleanly. Log them in the Pitch Studio to track growth over weeks.',
            tip: 'Range expands slowly and safely. A semitone a month is real, lasting progress.',
          },
        ],
      },
      {
        id: 'ten-minute-better',
        title: 'Better Singing in 10 Minutes',
        emoji: '⏱️',
        minutes: 10,
        level: 'All levels',
        summary:
          'A focused 10-minute routine that audibly improves your tone in a single session.',
        video: {
          youtubeId: 'Plm0T4xQWFw',
          title: 'The BEST Vocal Warm-Up — Better Singing in 10 Minutes',
          coach: 'Healthy Vocal Technique',
        },
        steps: [
          {
            title: 'A pre-performance ritual',
            body: 'Use this routine right before karaoke or a performance. It balances your voice so your first song doesn\'t have to be the warm-up.',
          },
          {
            title: 'Then sing your song',
            body: 'Immediately after, sing a song you love. Apply the ease you just built. This is how practice becomes performance.',
          },
        ],
      },
      {
        id: 'karaoke-ready',
        title: 'Karaoke-Ready Confidence',
        emoji: '🎶',
        minutes: 6,
        level: 'All levels',
        summary:
          'Bridge from blending with the original vocals to carrying the melody yourself.',
        steps: [
          {
            title: 'Pick a song in your range',
            body: 'Choose a song whose melody sits comfortably between your low and high notes (check your range in the Pitch Studio). The right song does half the work.',
          },
          {
            title: 'Learn the melody alone',
            body: 'Hum the melody with no lyrics until it is solid. You said you sound best blending with the original vocals — this step transfers that accuracy to when the vocals drop out.',
            tip: 'Practice the chorus until you could sing it with the music muted. That is true independence.',
          },
          {
            title: 'Perform it',
            body: 'Stand tall, breathe low, and commit. Confidence is a sound — audiences hear it. You have trained for this.',
          },
        ],
      },
    ],
  },
]

export const ALL_LESSONS: Lesson[] = MODULES.flatMap((m) => m.lessons)

export function findLesson(id: string): { module: Module; lesson: Lesson } | null {
  for (const module of MODULES) {
    const lesson = module.lessons.find((l) => l.id === id)
    if (lesson) return { module, lesson }
  }
  return null
}

export const COACH_VIDEOS: CoachVideo[] = ALL_LESSONS.flatMap((l) =>
  l.video ? [l.video] : [],
)
