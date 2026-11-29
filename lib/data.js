// EDIT: all prices (INR) and timelines are placeholders. Set your real numbers here.
export const services = [
  { slug: 'mobile-apps', title: 'Mobile apps', summary: 'Android and iOS apps from one Flutter codebase.',
    from: 60000, timeline: '6 to 12 weeks',
    features: ['Login with phone, email or Google', 'Push notifications', 'Online payments and COD', 'Offline support', 'Play Store and App Store publishing help'],
    tech: ['Flutter', 'Dart', 'Firebase', 'Node.js'],
    best: 'Fitness, booking, ordering and membership apps.' },
  { slug: 'websites', title: 'Websites and web apps', summary: 'Fast, responsive websites, stores and dashboards.',
    from: 25000, timeline: '2 to 8 weeks',
    features: ['Responsive design', 'Product catalogue and checkout', 'Admin dashboard', 'SEO-friendly pages', 'Domain, hosting and SSL setup'],
    tech: ['Next.js', 'Laravel', 'MySQL', 'Cloudinary'],
    best: 'Business sites, online stores and admin panels.' },
  { slug: 'business-software', title: 'Business software', summary: 'Inventory, production, billing and order systems.',
    from: 80000, timeline: '8 to 16 weeks',
    features: ['Inventory and stock tracking', 'Orders and production flow', 'Billing and invoices', 'Staff roles and permissions', 'Reports with Excel and PDF export'],
    tech: ['Node.js', 'MongoDB', 'Express', 'Firebase'],
    best: 'Shops, small factories and institutions replacing paper or spreadsheets.' },
];

export const estimator = {
  types: { 'Mobile app': 60000, 'Website': 25000, 'Business software': 80000, 'Custom solution': 100000 },
  platforms: { Android: 0, iOS: 15000, Web: 20000 },
  features: { 'User login': 8000, 'Payments': 15000, 'Push notifications': 6000, 'Admin dashboard': 20000, 'Real-time chat or sync': 20000, 'Reports and export': 10000, 'Maps and location': 8000 },
  range: 0.4, // upper estimate = lower * (1 + range)
};

export const faqGroups = {
  Pricing: [
    ['What affects the price?', 'Mainly the number of features, platforms and screens, plus integrations such as payments. Use the estimator for a starting figure.'],
    ['Are there hidden costs?', 'No. Third-party costs (domain, hosting, store accounts, SMS) are listed in your quote.'],
    ['How do payments work?', 'Larger projects are split into milestones, so you pay as work is delivered.'],
  ],
  Timelines: [
    ['How long will it take?', 'Small websites take a few weeks. Apps and business systems usually take 6 to 16 weeks. You get a firm timeline after discovery.'],
    ['Can you work faster?', 'Often yes, by launching a smaller first version and adding features later.'],
  ],
  Maintenance: [
    ['What happens after launch?', 'Bugs found soon after launch are fixed free. After that you can request servicing from the client portal or take a monthly support plan.'],
    ['Do you add features later?', 'Yes. New features are quoted separately and built on the same codebase.'],
  ],
  Technology: [
    ['Why Flutter?', 'One codebase runs natively on Android and iOS, which cuts cost and time.'],
    ['Where is my data stored?', 'On Firebase or MySQL/MongoDB cloud hosting, with authentication and encrypted connections.'],
    ['Do I own the code?', 'Yes, after the project is complete and paid for.'],
  ],
};