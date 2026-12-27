/** Business details used across the site. Change them here only. */
export const business = {
  name: 'Cornerstone Construction',
  legalName: 'Cornerstone General Contractors',
  tagline: 'Build • Restore • Transform',
  message: 'Every trade under one roof. One contract. One crew accountable to the finish.',
  phone: '314-916-6337',
  phoneHref: 'tel:3149166337',
  email: 'info@cornerstone.construction',
  address: { street: '501 E Wabash St', city: "O'Fallon", state: 'MO', zip: '63366' },
  hours: [
    ['Monday to Friday', '9 AM to 5 PM'],
    ['Saturday and Sunday', 'Closed'],
    ['Emergency service', '24/7'],
  ],
  disclaimer:
    'Cornerstone General Contractors is a licensed general contractor. We do not act as a public adjuster, negotiate insurance claims on your behalf, or represent you in any legal proceeding with your insurer. Under Missouri law (RSMo §407.725), we do not pay, waive, or rebate insurance deductibles. Where a public adjuster or attorney is required, those professionals represent you independently.',
} as const;

export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'https://cornerstone.construction').replace(/\/$/, '');
