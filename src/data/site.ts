export const site = {
  name: 'TopDeal Services',
  company: 'TopDeal Communications Sdn Bhd',
  tagline: 'Accelerate Your Business',
  address: ['Block G-2-2, Connaught Avenue,', 'Jalan 9, Taman Bukit Cheras,', '56000 KL.'],
  directions: 'https://waze.com/ul/hw283e0qkc',
  phones: [
    { label: '+603-95216483', href: 'tel:+60395216483' },
    { label: '+6012-4972768', href: 'tel:+60124972768' },
  ],
  email: 'admin@topdealservices.com.my',
  contactPerson: { name: 'Staven Soo', email: 'staven.celcom@gmail.com' },
  whatsapp: 'https://goo.gl/6gHQdS',
  webmail: 'https://webmail.topdealservices.com.my/',
};

export const nav = [
  { label: 'Home', href: '/' },
  { label: 'About Us', href: '/about-us/' },
  {
    label: 'Products & Services',
    children: [
      { label: 'Celcom Business', href: '/celcom-business/' },
      { label: 'Roaming Packages', href: '/roaming-packages/' },
      { label: 'IT Solutions', href: '/it-solutions/' },
      { label: 'DRaaS | RaaS', href: '/draas-raas/' },
    ],
  },
  { label: 'Careers Opportunity', href: '/careers/' },
  { label: 'Contact Us', href: '/contact-us/' },
];
