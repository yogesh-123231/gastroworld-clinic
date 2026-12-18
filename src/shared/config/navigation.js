export const SHOW_BLOG = false;

export const NAV = [
  { label: 'Home', href: '/' },
  { label: 'About Us', href: '/about-us/', children: [{ label: 'Dr Manoj Kolhe', href: '/dr-manoj-kolhe/' }] },
  { label: 'Services', href: '/our-services/', children: [
    { label: 'Consultation', href: '/consultation/', children: [
      ['Gastroenterology diseases', '/gastroenterology-diseases/'], ['Liver related diseases', '/liver-related-diseases/'],
      ['Liver transplant counselling', '/liver-transplant-counselling/'], ['Gallbladder & Pancreas Diseases', '/gallbladder-pancreas-diseases/'],
      ['Gastrointestinal cancers', '/gastrointestinal-cancers/']].map(([label, href]) => ({ label, href })) },
    { label: 'Endoscopic Procedures', href: '/endoscopic-procedures/', children: [
      ['Upper GI endoscopy', '/upper-gi-endoscopy/'], ['Colonoscopy', '/colonoscopy-sigmoidoscopy/'],
      ['ERCP', '/ercp-stone-removal-and-stenting/'], ['Endo ultrasound', '/endo-ultrasound/']].map(([label, href]) => ({ label, href })) },
    { label: 'Day care GI procedures', href: '/day-care-gi-procedures/', children: [
      ['Ascitic Tapping', '/ascitic-tapping/'], ['Albumin Infusion', '/albumin-infusion/'], ['Vaccination', '/vaccination/'],
      ['Fibroscan', '/fibroscan/'], ['Laboratory', '/laboratory/'], ['Pharmacy Services', '/pharmacy-services/']].map(([label, href]) => ({ label, href })) },
    { label: 'Nutritional counselling', href: '/nutritional-counselling/', children: [
      ['Liver and pancreatic diseases diet', '/liver-and-pancreatic-diseases-diet/'], ['Common Gastro illness diet', '/common-gastro-ilness-det/']].map(([label, href]) => ({ label, href })) },
  ] },
  { label: 'Case studies', href: '/case-studies/' },
  ...(SHOW_BLOG ? [{ label: 'Blogs', href: '/blogs/' }] : []),
  { label: 'FAQ', href: '/faq/' },
  { label: 'Contact Us', href: '/contact-us/' },
];
