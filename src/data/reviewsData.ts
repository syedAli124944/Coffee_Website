import { ReviewItem } from '../types';

export const INITIAL_REVIEWS: ReviewItem[] = [
  {
    id: 'rev_01',
    authorName: 'Elena Rostova',
    authorAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=400&auto=format&fit=crop',
    authorTitle: 'Specialty Coffee Q-Grader & Writer',
    rating: 5,
    date: '2026-08-24T14:20:00Z',
    formattedDate: 'Aug 24, 2026',
    title: 'The Yirgacheffe Washed is unmatched in clarity',
    content: 'Brewing this on an Origami dripper with Kalita wave filters brought out the most vibrant jasmine florals and bergamot finish I have tasted all year. The roast curve is executed with surgical precision—zero roast defects, pure terroir expression.',
    productOrExperience: 'Ethiopia Yirgacheffe - Single Origin',
    isVerifiedBuyer: true,
    helpfulCount: 42,
    tags: ['Pour Over', 'Floral Notes', 'Light Roast']
  },
  {
    id: 'rev_02',
    authorName: 'Marcus Sterling',
    authorAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400&auto=format&fit=crop',
    authorTitle: 'Home Espresso Enthusiast',
    rating: 5,
    date: '2026-08-20T09:15:00Z',
    formattedDate: 'Aug 20, 2026',
    title: 'Ritual House Blend produces thick, velvety crema',
    content: 'Dialed in at 1:2.1 ratio on my La Marzocco Micra in 27 seconds. Rich 85% dark chocolate, toasted hazelnut, and candied blood orange zest that cuts through oat milk with incredible balance. My daily morning ritual is officially redefined.',
    productOrExperience: 'House Blend: Ritual',
    isVerifiedBuyer: true,
    helpfulCount: 28,
    tags: ['Espresso', 'Velvety Crema', 'Daily Driver']
  },
  {
    id: 'rev_03',
    authorName: 'Aria Chen',
    authorAvatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=400&auto=format&fit=crop',
    authorTitle: 'Architect & Cafe Regular',
    rating: 5,
    date: '2026-08-16T11:45:00Z',
    formattedDate: 'Aug 16, 2026',
    title: 'The Flagship Roastery tasting room is a sensory sanctuary',
    content: 'Visited the Portland tasting room on Roastery Lane. The cupping flight paired with the whipped ricotta fig brioche toast was transcendent. The staff takes coffee education seriously without any pretension. A masterclass in hospitality.',
    productOrExperience: 'Flagship Roastery & Bakery Experience',
    isVerifiedBuyer: true,
    helpfulCount: 35,
    tags: ['Cafe Atmosphere', 'Bakery Pairing', 'Sensory Cupping']
  },
  {
    id: 'rev_04',
    authorName: 'David K. Berg',
    authorAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=400&auto=format&fit=crop',
    authorTitle: 'Chemex Aficionado',
    rating: 5,
    date: '2026-08-10T16:00:00Z',
    formattedDate: 'Aug 10, 2026',
    title: 'Guatemala Antigua has the sweetest brown sugar finish',
    content: 'Clean, sweet, with complex notes of dried fig, milk chocolate, and subtle red apple acidity. Ships in valve-sealed recycled paper bags roasted just 48 hours prior to arrival. You can smell the freshness before even slicing open the box.',
    productOrExperience: 'Guatemala Antigua Los Volcanes',
    isVerifiedBuyer: true,
    helpfulCount: 19,
    tags: ['Chemex', 'Fresh Roasted', 'Single Origin']
  },
  {
    id: 'rev_05',
    authorName: 'Sofia Montalvo',
    authorAvatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=400&auto=format&fit=crop',
    authorTitle: 'Pastry Chef & Coffee Collector',
    rating: 5,
    date: '2026-08-05T08:30:00Z',
    formattedDate: 'Aug 05, 2026',
    title: 'Cardamom knot + Kenya Nyeri double shot = Pure magic',
    content: 'The pastry laminations are crisp, buttery, and heavily scented with freshly crushed green cardamom. Paired with the blackcurrant pop of the Kenya Nyeri, it is simply the best morning breakfast combination in town.',
    productOrExperience: 'Morning Bakery & Kenya Nyeri',
    isVerifiedBuyer: true,
    helpfulCount: 22,
    tags: ['Bakery', 'Cardamom Knot', 'Kenya Nyeri']
  }
];
