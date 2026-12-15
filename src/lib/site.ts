/**
 * Everything Kishore needs to change lives in this file.
 * Search for "TODO" before launch.
 */
export const site = {
  name: "Kishore",
  title: "Kishore | Personal training and strength coaching",
  description:
    "One to one strength coaching with Kishore. A training week built around the days you have, adjusted to how you slept, for twelve weeks at a time.",

  // TODO: the real address. Enquiries open an email to it when `whatsapp` is empty.
  email: "hello@example.com",

  // TODO: full number with country code, digits only, e.g. "919876543210".
  // When set, the enquiry form opens WhatsApp instead of email.
  whatsapp: "",

  // TODO: the real profile, e.g. "https://instagram.com/…". Hidden while empty.
  instagram: "",
};

export const nav = [
  { href: "#week", label: "Your week" },
  { href: "#training", label: "Training" },
  { href: "#plan", label: "First 12 weeks" },
  { href: "#formats", label: "Ways to train" },
];

export const formats = [
  {
    name: "In person",
    summary: "One to one on the gym floor, every set coached.",
    points: [
      "60 minute sessions, only you and Kishore",
      "Warm-up, main lifts and cool-down all led",
      "A written plan for the days you train alone",
      "Form checked on video between sessions",
    ],
  },
  {
    name: "Online",
    summary: "The same plan, coached through your phone.",
    points: [
      "A new training week sent every Sunday",
      "Film your main lifts, get notes back",
      "One video call every two weeks",
      "Built for the equipment you actually have",
    ],
  },
  {
    name: "In a pair",
    summary: "Bring a friend and split the hour.",
    points: [
      "60 minute sessions for two people",
      "Separate weights and targets for each of you",
      "Best when your schedules already match",
      "Switch to one to one at any point",
    ],
  },
];

export const faqs = [
  {
    q: "I have never lifted. Is that a problem?",
    a: "No. The first two weeks are spent learning to squat, hinge, press and pull with light weights. Load goes up only once the movement looks right.",
  },
  {
    q: "I mostly want to lose fat. Why lift?",
    a: "Lifting protects muscle while you eat a little less, so the weight you lose is mostly fat. Your plan pairs three lifting days with walking and simple food targets.",
  },
  {
    q: "How long is a session?",
    a: "Sixty minutes, including a ten minute warm-up. Conditioning days are shorter, usually forty.",
  },
  {
    q: "Do I need a fitness band or watch?",
    a: "It helps, but it is optional. Without one, you answer three questions before each session: how you slept, how sore you are, how stressed you are.",
  },
  {
    q: "What about food?",
    a: "You get a daily protein target and a rough calorie range, worked out from your usual meals. There is no banned list.",
  },
  {
    q: "I have an old injury. Can we work around it?",
    a: "Usually, yes. Mention it in your first message. If it is recent or still painful, see a doctor or physiotherapist first and bring their advice with you.",
  },
];
