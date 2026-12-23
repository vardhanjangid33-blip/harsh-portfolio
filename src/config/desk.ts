import controller from '../assets/desk/controller.svg'
import stickyNote from '../assets/desk/sticky-note.svg'
import macbook from '../assets/desk/macbook.svg'
import ipad from '../assets/desk/ipad.svg'
import phone from '../assets/desk/phone.svg'
import sketchbook from '../assets/desk/sketchbook.svg'
import pencil from '../assets/desk/pencil.svg'
import keyboard from '../assets/desk/keyboard.svg'
import mouse from '../assets/desk/mouse.svg'
import glasses from '../assets/desk/glasses.svg'
import weeklyPlan from '../assets/desk/weekly-plan.svg'
import book from '../assets/desk/book.svg'
import photoPrint from '../assets/img/photo-print.webp'
import codeTag from '../assets/desk/code-tag.svg'
import jaipurTicket from '../assets/desk/jaipur-ticket.svg'

/** width, height, left, top, rotation */
type Spot = [number, number, number, number, number]
export type DeskItem = { id: string; name: string; src: string; desktop: Spot; mobile: Spot }

export const boards = { desktop: [1192, 760], mobile: [342, 1380] } as const

export const deskItems: DeskItem[] = [
  { id: 'controller', name: 'Game controller', src: controller, desktop: [220, 150, 28, 34, 10], mobile: [158, 108, 6, 24, 10] },
  { id: 'sticky-note', name: 'Sticky note: But why did they tap that?', src: stickyNote, desktop: [190, 180, 250, 104, -4], mobile: [137, 130, 188, 26, -4] },
  { id: 'macbook', name: 'MacBook with a design file open', src: macbook, desktop: [320, 310, 456, 26, 0], mobile: [304, 295, 19, 186, 0] },
  { id: 'ipad', name: 'iPad with wireframe sketches and a stylus', src: ipad, desktop: [218, 260, 806, 34, 4], mobile: [164, 195, 12, 624, -3] },
  { id: 'phone', name: 'Phone with a platform game', src: phone, desktop: [126, 240, 1038, 60, -9], mobile: [91, 173, 222, 622, -9] },
  { id: 'sketchbook', name: 'Sketchbook with a wireframe', src: sketchbook, desktop: [230, 190, 20, 226, -5], mobile: [166, 137, 10, 916, -5] },
  { id: 'pencil', name: 'Pencil', src: pencil, desktop: [210, 40, 250, 392, 32], mobile: [151, 29, 182, 956, 32] },
  { id: 'keyboard', name: 'Keyboard', src: keyboard, desktop: [344, 132, 452, 366, -2], mobile: [248, 95, 12, 508, -2] },
  { id: 'mouse', name: 'Mouse', src: mouse, desktop: [78, 126, 822, 368, 8], mobile: [56, 91, 272, 500, 8] },
  { id: 'glasses', name: 'Glasses', src: glasses, desktop: [224, 82, 930, 372, -8], mobile: [161, 59, 160, 838, -6] },
  { id: 'weekly-plan', name: "Today's plan: sketch the idea, move one pixel, move it back, finish level 12", src: weeklyPlan, desktop: [220, 206, 44, 494, 3], mobile: [158, 148, 12, 1076, 3] },
  { id: 'book', name: 'Book: One more chapter, a bedtime lie', src: book, desktop: [160, 216, 312, 520, 6], mobile: [115, 156, 202, 1040, 6] },
  { id: 'photo-print', name: 'Photo print of Harsh: Me, off duty', src: photoPrint, desktop: [154, 196, 562, 528, 7], mobile: [111, 141, 208, 1216, 7] },
  { id: 'code-tag', name: 'Code tag that says harsh', src: codeTag, desktop: [172, 62, 776, 540, -7], mobile: [124, 45, 14, 846, -7] },
  { id: 'jaipur-ticket', name: 'Ticket: Made in Jaipur', src: jaipurTicket, desktop: [230, 110, 900, 600, 5], mobile: [166, 79, 14, 1262, 5] },
]
