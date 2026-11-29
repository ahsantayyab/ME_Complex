// All venue content in one place — edit here to update the website.
// Menu items are taken exactly from the official Mervi Event Complex menu card.

export const CONTACT = {
  managerDisplay: '+92 323 5805367',
  managerTel: '+923235805367',
  managerWhatsApp: '923235805367',
  officeDisplay: '0300-5805367',
  officeTel: '+923005805367',
  tiktok: 'https://www.tiktok.com/@mervieventcomplex',
  tiktokHandle: '@mervieventcomplex',
  address: ['Rawalpindi Road, Near ADC', 'Talagang, Pakistan'],
  mapsLink: 'https://maps.app.goo.gl/RwPD4KjQ9DMC4ttAA',
  mapEmbed:
    'https://maps.google.com/maps?q=Mervi%20Event%20Complex%2C%20Talagang%E2%80%93Fateh%20Jang%20Rd%2C%20Talagang%2C%20Pakistan&z=15&output=embed'
};

export const NAV = [
  ['home', 'Home'],
  ['hall', 'The Hall'],
  ['walkthrough', 'Film'],
  ['tour', '3D Tour'],
  ['menu', 'Menu'],
  ['services', 'Services'],
  ['location', 'Location'],
  ['book', 'Contact']
];

export const EVENTS = ['Wedding', 'Mehndi', 'Baraat', 'Walima', 'Special Event'];

export const OCCASIONS = [
  { n: 'I', title: 'Weddings', text: 'The grand celebration — a full hall, a glowing stage and a banquet for every guest.', img: 'img/hall-interior.jpg', pos: '70% 50%' },
  { n: 'II', title: 'Mehndi', text: 'Colour, music and dholki nights, with our dedicated Mehndi Special menu.', img: 'img/bridal-stage.jpg', pos: '50% 50%' },
  { n: 'III', title: 'Baraat', text: 'A lit-up entrance and spacious parking to welcome the baraat in style.', img: 'img/exterior-night.jpg', pos: '55% 50%' },
  { n: 'IV', title: 'Walima', text: 'Graceful seating and a refined banquet for a warm, elegant reception.', img: 'img/hall-panorama.jpg', pos: '30% 50%' },
  { n: 'V', title: 'Special Events', text: 'Engagements, birthdays, family gatherings and corporate dinners.', img: 'img/walkthrough-poster.jpg', pos: '50% 40%' }
];

export const MENUS = [
  { id: 'Menu 1', tag: 'Classic Chicken', note: 'A complete wedding banquet, served fresh for every guest.',
    items: ['Chicken Qorma', 'Chicken Pulao / Biryani', 'Roghani Nan / Roti', 'Raita', 'Green Salad', 'Kheer / Halwa', 'Cold Drinks', 'Mineral Water'] },
  { id: 'Menu 2', tag: 'Mutton Signature', note: 'Our premium mutton banquet for a truly royal table.',
    items: ['Mutton Qorma', 'Chicken Pulao / Biryani', 'Roghani Nan / Roti', 'Raita', 'Green Salad', 'Kheer / Halwa', 'Cold Drinks', 'Mineral Water'] },
  { id: 'Menu 3', tag: 'Beef Feast', note: 'A hearty, traditional banquet loved by every family.',
    items: ['Beef Qorma', 'Chicken Pulao / Biryani', 'Roghani Nan / Roti', 'Raita', 'Green Salad', 'Kheer / Halwa', 'Cold Drinks', 'Mineral Water'] },
  { id: 'Menu 4', tag: 'Mervi Mehndi Special', note: 'Our special spread for Mehndi nights — rich, homely and festive.',
    items: ['Chicken Qorma', 'Halwa Petha', 'Aloo Achari', 'Channay', 'Roghani Nan / Roti', 'Green Salad', 'Podina Chatni', 'Cold Drinks', 'Mineral Water'] }
];

export const ADDITIONAL = ['Gol Gappay', 'Dahi Baray', 'Channa Chaat', 'Saag', 'Makkai Ki Roti', 'Achaar', 'Makhan', 'Lab-e-Shireen'];

export const SPECIALS = [
  { title: 'From the Kitchen', note: 'Main course specials', items: ['Chicken Tikka', 'Seekh Kabab', 'Reshmi Kabab', 'Chicken Steam Roast', 'Chicken Malai Boti', 'Fried Fish', 'Chicken Pakoras', 'Chicken Jalfrezi', 'Palak Paneer'] },
  { title: 'Drinks & Salads', note: 'Refreshments and sides', items: ['Kashmiri Tea', 'Soup with Crackers', 'Juice', 'Soft Drinks', 'Russian Salad', 'Macaroni Salad', 'Channa Salad', 'Green Tea'] },
  { title: 'Desserts & Bars', note: 'Sweet endings', items: ['Halwa Gajar', 'Halwa Petha', 'Hot Gulab Jamun', 'Ice Cream', 'Kulfa Faluda', 'Zarda Mutanjan', 'Shahi Tukra', 'Jalebi', 'Bakery Bar', 'Salad Bar'] }
];

export const SERVICES = [
  { t: 'Stage Decoration', d: 'Floral bridal stages styled to your theme', icon: 'M3 20h18M5 20V11h14v9M8 11V8a4 4 0 0 1 8 0v3' },
  { t: 'Dance Floor', d: 'A lit floor for Mehndi nights and celebrations', icon: 'M3 3h18v18H3zM3 9h18M3 15h18M9 3v18M15 3v18' },
  { t: 'Spot Light', d: 'Dramatic lighting for entries and moments', icon: 'M9 3h6l-1 5h-4zM10 8l-5 13h14L14 8' },
  { t: 'DJ & Sound System', d: 'Professional sound for music and speeches', icon: 'M6 3h12v18H6zM12 10a4 4 0 1 0 0 8a4 4 0 1 0 0-8M12 6v1' },
  { t: 'Entrance Decor', d: 'A grand welcome from the very first step', icon: 'M4 21V10a8 8 0 0 1 16 0v11M8 21v-9a4 4 0 0 1 8 0v9M2 21h20' },
  { t: 'Photographer', d: 'Every smile and ritual, beautifully captured', icon: 'M3 7h18v13H3zM8 7l2-3h4l2 3M12 9.5a4 4 0 1 0 0 8a4 4 0 1 0 0-8' },
  { t: 'Wedding Cake', d: 'A celebration cake for the couple', icon: 'M5 21h14M6 21v-6h12v6M8 15v-4h8v4M12 11V7' },
  { t: 'Electric Anar', d: 'Sparkling fireworks-style effects for the entry', icon: 'M12 21v-6M12 15L8 6M12 15l4-9M12 15V4M12 15l-7-4M12 15l7-4M9 21h6' }
];

export const STEPS = [
  { t: 'Enquire', d: 'Send your date, guest count and menu choice on WhatsApp or call the hall manager.' },
  { t: 'Visit & confirm', d: 'Tour the hall, finalise your menu, stage and services, and lock in your date.' },
  { t: 'Celebrate', d: 'Our team manages the décor, catering and service — you simply enjoy the day.' }
];

export const SPOTS = [
  { k: 'Entrance', u: 0.115, v: 0.58, t: 'Grand Entrance', d: 'Carved wooden doors open straight onto the banquet floor, framed by gilded wall panels.' },
  { k: 'Dining', u: 0.29, v: 0.8, t: 'Banquet Dining', d: 'Gold-framed glass tables with ivory and black velvet chairs — elegant seating for large families.' },
  { k: 'Chandeliers', u: 0.47, v: 0.22, t: 'Crystal Chandeliers', d: 'Tiered crystal chandeliers and floral light rings glow beneath a draped silk ceiling.' },
  { k: 'Bridal Stage', u: 0.765, v: 0.6, t: 'Bridal Stage', d: 'A floral arch, royal sofa and fresh arrangements create the centrepiece for the couple.' },
  { k: 'Floral Décor', u: 0.92, v: 0.5, t: 'Floral Décor', d: 'Fresh flower towers and table centrepieces — styled to match your colours and theme.' }
];

export const GALLERY = [
  { src: 'img/bridal-stage.jpg', alt: 'Bridal stage with white lattice arches and pink and white floral décor', cap: 'The bridal stage', cls: 'wide' },
  { src: 'img/hall-interior.jpg', alt: 'Banquet seating under crystal chandeliers', cap: 'The banquet floor', cls: 'tall' },
  { src: 'img/exterior-night.jpg', alt: 'Mervi Event Complex exterior lit at night', cap: 'The entrance by night', cls: '' },
  { src: 'img/hall-panorama.jpg', alt: 'Wide view of the hall with gold-carved walls', cap: 'Gold-carved interiors', cls: '' },
  { src: 'img/walkthrough-poster.jpg', alt: 'Mirror aisle leading to the floral bridal stage', cap: 'The mirror aisle', cls: '' }
];
