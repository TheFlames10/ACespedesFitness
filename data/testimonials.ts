export type Testimonial = {
  id: string
  name: string
  location?: string
  tags?: string[]
  /**
   * Optional. Written testimonials include a quote; video-only entries may omit it.
   */
  quote?: string
  beforePhoto?: string
  afterPhoto?: string
  /**
   * General photos (not before/after). For video entries, these render in the
   * right column alongside the embed.
   */
  photos?: string[]
  /**
   * YouTube video ID (the part after ?v= or /embed/).
   * Set to an empty string '' to show a "Video coming soon" placeholder.
   * Leave undefined to show no video section at all.
   */
  youtubeId?: string
}

export const testimonials: Testimonial[] = [
  // ─── Video testimonials ──────────────────────────────────────────────────
  {
    id: 'jay-wendi',
    name: 'Jay & Wendi',
    photos: [
      '/testimonials/jay-wendi-1.jpg',
      '/testimonials/jay-wendi-2.jpg',
    ],
    youtubeId: 'MkcJvCs4idc',
  },
  {
    id: 'laura-cornejo',
    name: 'Laura Cornejo',
    photos: ['/testimonials/laura-cornejo-1.jpg'],
    youtubeId: '6HnOgEuPP00',
  },
  {
    id: 'christian-arriaga',
    name: 'Christian Arriaga',
    photos: ['/testimonials/christian-arriaga-1.jpg'],
    youtubeId: 'J9RscBcPjjE',
  },
  {
    id: 'andrew-rocha',
    name: 'Andrew Rocha',
    youtubeId: '1gWBzts_9Xk',
  },
  {
    id: 'chyngyz-eshenaliev',
    name: 'Chyngyz Eshenaliev',
    youtubeId: 'yJbOw48GS1U',
  },
  {
    id: 'noah-loul',
    name: 'Noah Loul',
    photos: ['/testimonials/noah-loul-1.jpg'],
    youtubeId: 'dUcRCNXFVc8',
  },

  // ─── Written testimonials ────────────────────────────────────────────────
  {
    id: 'cristina-l',
    name: 'Cristina L.',
    quote:
      "I've been training with Angel for a little over six weeks, and the difference he makes is undeniable. If you're looking for an even-keeled trainer who knows how to nudge, encourage, and keep you consistent, Angel is your guy.\n\nHe is genuinely committed to his clients' success, which shows through both his group check-ins and the individualized attention he gives. He takes the time to understand what I need, adjusts my plan thoughtfully, and supports me in a way that feels personal and sustainable.\n\nOne of the things I value most is how he educates his clients. His weekly nutrition mini-series has completely shifted how I think about fueling my body. He isn't just training people for short-term results — he's empowering us with the knowledge and habits to succeed long term.\n\nWorking with Angel has been one of the best investments I've made in my health and overall well-being. He's not just a trainer; he's a true partner in the process.",
  },
  {
    id: 'mj',
    name: 'MJ',
    tags: ['168 → 160 lbs', '1 month'],
    quote:
      "Hi! My name is MJ, and I joined Angel Cespedes Fitness in August. I was already into working out — still fairly new to it — but I knew I needed to take things to the next level. Before I joined, I weighed 168 lbs, and my goal was to get down to 155 lbs.\n\nWith Coach Angel's help and guidance, I hit 160 lbs in just one month! He's thorough, organized, and pushes you just enough to reach the goals you set together. Through his weekly check-ins and support, I learned how to meal prep without making things too complicated or overwhelming. He also taught me which supplements work best and explained the \"how\" and \"why\" behind them.\n\nWhat's even better is that Coach Angel also trains at the same gym I go to, so whenever he sees me, he checks in, corrects my form, and motivates me to challenge myself — whether that's lifting heavier or hitting a new PR.\n\nAngel is one of those coaches who's easy to work with — personable, approachable, and genuinely invested in all his clients. Be sure to follow him on his socials! Everything you see there — his workouts, meal plans, and discipline — he applies to his clients as well. He truly practices what he preaches.\n\nThank you for everything, Coach Angel! Thank you for inspiring me to do better and be better. Cheers to a healthy lifestyle and smart choices!",
  },
  {
    id: 'ayelet-b',
    name: 'Ayelet B.',
    location: 'Northridge, CA',
    tags: ['Lost 10 lbs', 'Gained 2% muscle', '3 months'],
    quote:
      "Hi I'm Ayelet, I'm from Northridge, California and I'm 35 years old.\n\nBefore joining Angel's program my fitness was ok-ish, I was going to the gym 2-3 times a week but I wasn't very consistent and didn't lead a super active life.\n\nMy biggest challenge before joining Angel's Fitness Blu3Print was definitely managing my diet. I wasn't over-eating, but my macros were imbalanced and I basically ate whatever I wanted whenever I wanted.\n\nBy joining Angel's program I was hoping to create a more organized life, be more intentional with my nutrition, and get in better shape to lose some weight.\n\nI think my biggest success was meal prepping and planning my week in advance according to the macros and calories that Angel recommended for me. And consistently making it to the gym at least 3 times a week!\n\nI lost 10 lbs in 3 months and gained 2% muscle mass, which was a really good pace for me because it made it sustainable. I feel stronger and more confident in my body, and I've definitely learned a lot!\n\nI learned how to manage my macros in a sustainable way and enjoy a balanced diet that supports my health and fitness goals.\n\nI would definitely recommend Angel's Fitness Blu3Print! Angel provides a science-based program that covers everything from exercise to nutrition and supplements to boost your energy, fitness, and overall health. He makes things super easy to follow with very clear and simple instructions, and he's always attentive to feedback, questions, and adjustments according to your needs and goals.",
  },
  {
    id: 'ashley-1',
    name: 'Ashley',
    tags: ['Lost 35 lbs'],
    quote:
      "I started working with Angel in August 2025, and I'm so thankful for everything he has helped me accomplish. Since starting, I've lost 35 pounds by improving my eating habits, staying accountable, and learning how to fuel my body in a realistic and sustainable way.\n\nWhat makes Angel stand out is how interactive and supportive he is. He does almost daily check-ins, listens when changes need to be made, adjusts nutrition weekly if needed, gives great advice, and is genuinely easy to work with. He truly cares about your progress and keeps you accountable without making it feel overwhelming.\n\nBecause of his guidance, I've increased my daily steps from 8,000 to 12,000 a day and I recently started 75 Hard feeling confident in the nutrition and hydration habits he helped me build.\n\nThank you Angel, for believing in me, supporting me, and helping me become a healthier version of myself. I'm so thankful for your guidance and all the knowledge you've shared.",
  },
  {
    id: 'ashley-2',
    name: 'Ashley',
    tags: ['200 → 173 lbs', 'Goal reached'],
    quote:
      "Hi Ya'll happy Thursday! I told Angel yesterday but wanted to share with ya'll because I am so freaking hyped. I stepped on the scale yesterday and I officially reached my goal weight that I set back in Agust! I started this journey in August at almost 200 lbs and as of today I am at 173!!!!! My goal was 175 by end of 2025 lol I was a couple days off but it has been reached!",
  },
  {
    id: 'joanna-f',
    name: 'Joanna F.',
    quote:
      "Working with Coach Angel has been truly life-changing. I was struggling to find my rhythm and stay consistent, but Angel helped me get back on track in the most encouraging and empowering way. He didn't just guide me through a personally tailored plan — he reminded me of my strength, helped me rebuild my mindset, and made me believe in myself again.\n\nI'm stronger, healthier, and more confident today because of his support and genuine passion for helping others. So grateful for you, Angel!",
  },
  {
    id: 'client-brother',
    name: 'ACES Method Client',
    quote:
      "My brother!!! I appreciate you so much!! Since day 1 you have always found a way to get the best out of me and continue to do so!! You're a huge motivation to my journey! The things you have accomplished with love and discipline etc. admirable!! Thank you!!! To bigger and better.",
  },
  {
    id: 'client-diet',
    name: 'ACES Method Client',
    quote:
      "But honestly, the diet ive been on and the ups n downs I've had is way better than the eating habits I've had in the past. I lost fat in my abdominal area and when I see my friends they notice my body looks different.\n\nSo I'm grateful to be at least trying with gym and diet consistency.",
  },
  {
    id: 'axel-m',
    name: 'Axel M.',
    tags: ['Under 180 lbs'],
    quote:
      "I never thought I'd be able to go back down to be under 180lbs, I was pushing close to 200lbs about a month before starting with you. So thank you for helping.",
  },
  {
    id: 'dreux-f',
    name: 'Dreux F.',
    tags: ['163.3 lbs'],
    quote:
      "I appreciate you! It's been going great! Seeing changes, last week I weighed myself at hardcore and I said I was 163.3.",
  },
  {
    id: 'client-under-170',
    name: 'ACES Method Client',
    tags: ['Under 170 lbs'],
    quote:
      "It was another good week! Steps lacking when I wfh but other than that it's been good! Broke under 170 finally!",
  },
  {
    id: 'client-loosing-weight',
    name: 'ACES Method Client',
    quote:
      "I have been so busy sorry I have not looked at my what's up. But you I have been on it. I am so happy I am loosing weight.",
  },
  {
    id: 'client-great-to-work-with',
    name: 'ACES Method Client',
    quote: "You've been great to work with. Thank you for pushing me!",
  },
  {
    id: 'client-205',
    name: 'ACES Method Client',
    tags: ['205 → 190-195 lbs goal'],
    quote:
      "My goal is to shed some weight while gaining some muscle and strength. I'm about 205 right now and I'm looking to get down to 190-195. I know by being in this program Angel will hold me accountable and help me get back on track on looking and feeling my best.",
  },
  {
    id: 'client-loving-app',
    name: 'ACES Method Client',
    quote:
      "I really like the training and loving app and the programs. Let me what you can do for me.",
  },
]