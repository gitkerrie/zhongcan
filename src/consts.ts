// Central site config — update these when brand/domain/nav change.
// TODO: replace working name + domain before launch + AdSense application.

export const SITE = {
  name: 'WokBridge', // working brand name
  tagline: 'Chinese home cooking, decoded for English-speaking cooks',
  domain: 'https://wokbridge.example.com', // replace before deploy
  defaultOgImage: '/og-default.png',
  // AdSense publisher ID — set after approval, leave empty to skip ad rendering
  adsensePublisherId: '',
};

export const NAV = [
  { label: 'Recipes', href: '/recipes/chili-stir-fried-pork' },
  { label: 'Culture', href: '/stories/chili-stir-fried-pork' },
  { label: 'Where to Buy', href: '/guides/where-to-buy-chinese-ingredients-nyc' },
  { label: 'Cook Along', href: '/cook-along' },
  { label: 'About', href: '/about' },
];

export const SOCIAL = {
  // fill in real handles when the content matrix launches
  tiktok: 'https://www.tiktok.com/@wokbridge',
  instagram: 'https://www.instagram.com/wokbridge',
  youtube: 'https://www.youtube.com/@wokbridge',
  email: 'hello@wokbridge.example.com',
};
