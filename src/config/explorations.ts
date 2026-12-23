// ─────────────────────────────────────────────────────────────
// DESIGN EXPLORATIONS: the thumbnails and the slides inside each one, in order.
// The pictures come from the "Graphic design work" folder. After changing them,
// update the list in scripts/images.mjs and run: npm run images
// ─────────────────────────────────────────────────────────────
const files = import.meta.glob<string>('../assets/explorations/*.webp', { eager: true, import: 'default' })

export type Slide = { alt: string; thumb: string; sm: string; lg: string; width: number }
export type Project = { name: string; slides: Slide[] }

const project = (id: string, name: string, width: number, alts: string[]): Project => ({
  name,
  slides: alts.map((alt, i) => {
    const file = (size: string) => files[`../assets/explorations/${id}-${i + 1}-${size}.webp`]
    return { alt, thumb: file('thumb'), sm: file('sm'), lg: file('lg'), width }
  }),
})

export const gatekeeper = project('gatekeeper', 'Gatekeeper QR Access App redesign', 1440, [
  'I Redesign My UI After Feedback: the Gatekeeper QR Access App before, with notes on too much aqua, weak visual hierarchy and a repetitive card layout',
  'A Cleaner and More Focused Experience: the app after, with better hierarchy, a focused scan button, balanced colour and a cleaner activity list',
  'Designed for Faster Gate Entry: quick scan, clear status, faster overview and simple navigation',
  'A clean Direction after Design review: the app before and after, side by side',
])
export const contacts = project('contacts', 'Google Contacts UX breakdown', 1440, [
  'Google Contacts UX Breakdown: a usability review of contact creation and search',
  'Understanding the Core Flows: adding a contact and searching contacts, step by step',
  'What I Observed: findings on contact creation, phone number entry and keyword search',
  'Evaluating the Experience: observed strengths and areas that need validation',
  'What Could Be Improved: test number-entry behaviour, evaluate search quality and validate system feedback',
])
export const button = project('button', 'Everything about the Button in UI/UX design', 1080, [
  'Everything about the Button in UI/UX design: anatomy, types, states, colour, labels and the UX laws behind them',
  'What is a button? Its parts: corner radius, label, icon, padding, border, background and margin',
  '10 types of buttons, from primary and secondary to toggle, split, ghost and CTA',
  '8 button states: default, hover, focus, pressed, loading, success, error and disabled',
  'Make priority obvious: button hierarchy, colour and size',
  'Easy to read and tap: button labels, touch target sizes and thumb reach',
  '5 UX laws behind every button: Fitts, Hick, Miller, Jakob and aesthetic-usability',
])
