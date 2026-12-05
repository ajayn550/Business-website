import heroHimachal from '../assets/hero-himachal.jpg';
import storyLake from '../assets/story-lake.jpg';
import destSpiti from '../assets/dest-spiti.jpg';
import destManali from '../assets/dest-manali.jpg';
import destRishikesh from '../assets/dest-rishikesh.jpg';
import destNainital from '../assets/dest-nainital.jpg';
import destShimla from '../assets/dest-shimla.jpg';
import destKedarnath from '../assets/dest-kedarnath.jpg';

export const ASSETS = {
  heroHimachal,
  storyLake,
  destSpiti,
  destManali,
  destRishikesh,
  destNainital,
  destShimla,
  destKedarnath,
};

export const HERO_SLIDES = [
  {
    id: 'himachal',
    image: heroHimachal,
    badge: 'Himachal Pradesh • Shimla • Manali • Spiti',
    locationLabel: 'Chamba & Kullu Valley, Himachal Pradesh',
  },
  {
    id: 'uttarakhand',
    image: destRishikesh,
    badge: 'Uttarakhand • Rishikesh • Nainital • Kedarnath',
    locationLabel: 'Garhwal & Kumaon Himalayas, Uttarakhand',
  },
  {
    id: 'spiti',
    image: destSpiti,
    badge: 'High-Altitude Expeditions • Spiti & Kinnaur',
    locationLabel: 'Spiti Valley Circuit, Himachal Pradesh',
  },
];

export const STATS = [
  {
    value: '98%',
    label: 'Happy Indian Travelers',
    detail: 'Across 4,200+ completed trips',
  },
  {
    value: '45+',
    label: 'Curated Destinations',
    detail: 'Across Himachal & Uttarakhand',
  },
  {
    value: '120+',
    label: 'Local Mountain Guides',
    detail: 'Certified Shimla & Garhwal team',
  },
];

export const DESTINATIONS_BENTO = [
  {
    id: 'spiti-valley-circuit',
    name: 'Spiti Valley',
    location: 'Himachal Pradesh',
    image: destSpiti,
    price: 18499,
    duration: '7D / 6N',
    layout: 'half',
    tag: 'Most Popular',
  },
  {
    id: 'manali-solang-kasol',
    name: 'Manali & Solang',
    location: 'Himachal Pradesh',
    image: destManali,
    price: 11999,
    duration: '5D / 4N',
    layout: 'half',
    tag: 'Best Seller',
  },
  {
    id: 'rishikesh-mussoorie-dhanaulti',
    name: 'Rishikesh & Ganga Valley',
    location: 'Uttarakhand',
    image: destRishikesh,
    price: 9499,
    duration: '4D / 3N',
    layout: 'wide',
    tag: 'Weekend Favorite',
  },
  {
    id: 'nainital-corbett-bhimtal',
    name: 'Nainital & Kumaon',
    location: 'Uttarakhand',
    image: destNainital,
    price: 12499,
    duration: '5D / 4N',
    layout: 'half',
    tag: 'Family Choice',
  },
  {
    id: 'shimla-kinnaur-sangla',
    name: 'Shimla & Kinnaur',
    location: 'Himachal Pradesh',
    image: destShimla,
    price: 14499,
    duration: '6D / 5N',
    layout: 'half',
    tag: 'Scenic Escape',
  },
];

export const TOUR_PACKAGES = [
  {
    id: 'spiti-valley-circuit',
    title: 'Spiti Valley & Chandratal Expedition',
    shortName: 'Spiti Valley, HP',
    state: 'Himachal Pradesh',
    category: 'Adventure',
    durationDays: 7,
    durationLabel: '7 Days / 6 Nights',
    pricePerPerson: 18499,
    originalPrice: 22999,
    rating: 4.9,
    reviewsCount: 318,
    bestSeason: 'May – October',
    pickupCities: ['Chandigarh', 'Shimla', 'Delhi (Volvo)'],
    image: destSpiti,
    highlights: [
      'Key Monastery & Kibber Village',
      'Hikkim World Highest Post Office',
      'Chandratal Lake Stargazing Camp',
      'Atal Tunnel & Kunzum Pass Drive',
    ],
    inclusions: [
      'Innova Crysta / Force Traveller (Mountain Expert Driver)',
      '6 Nights boutique homestays & luxury Swiss camps',
      'Daily breakfast & dinner (authentic Himachali + North Indian)',
      'Oxygen cylinder, inner line permits & 24/7 Shimla desk support',
    ],
    exclusions: [
      'Personal expenses, monument entry fees & lunch',
      '5% GST as applicable',
    ],
    itinerary: [
      { day: 'Day 1', title: 'Shimla / Chandigarh to Sangla Valley', desc: 'Scenic morning drive along the Sutlej river through pine gorges. Evening bonfire by Baspa river.' },
      { day: 'Day 2', title: 'Sangla – Chitkul – Kalpa', desc: 'Visit Chitkul, the last inhabited village near the Indo-Tibet border, then sunset views of Kinnaur Kailash.' },
      { day: 'Day 3', title: 'Kalpa to Tabo via Nako Lake', desc: 'Cross Khab Sangam and explore the 1,000-year-old Tabo Monastery.' },
      { day: 'Day 4', title: 'Tabo – Dhankar – Kaza', desc: 'Visit cliffside Dhankar Monastery and Pin Valley before settling in Kaza.' },
      { day: 'Day 5', title: 'Key, Kibber, Hikkim & Langza', desc: 'Post postcards from Hikkim, spot Himalayan fossils in Langza, and explore Key Monastery.' },
      { day: 'Day 6', title: 'Kaza to Chandratal Lake via Kunzum Pass', desc: 'Cross Kunzum La (4,551m) and camp near the crescent-shaped Chandratal alpine lake.' },
      { day: 'Day 7', title: 'Chandratal to Manali via Atal Tunnel', desc: 'Drive through Batal and Atal Tunnel to Manali for evening departure.' },
    ],
  },
  {
    id: 'manali-solang-kasol',
    title: 'Manali, Solang & Kasol Alpine Escape',
    shortName: 'Manali & Solang, HP',
    state: 'Himachal Pradesh',
    category: 'Family & Couples',
    durationDays: 5,
    durationLabel: '5 Days / 4 Nights',
    pricePerPerson: 11999,
    originalPrice: 14999,
    rating: 4.8,
    reviewsCount: 542,
    bestSeason: 'All Year',
    pickupCities: ['Delhi (AC Volvo)', 'Chandigarh', 'Bhuntar Airport'],
    image: destManali,
    highlights: [
      'Solang Valley Snow & Paragliding',
      'Atal Tunnel & Sissu Waterfall',
      'Old Manali Cafes & Hidimba Temple',
      'Kasol Parvati River & Manikaran Sahib',
    ],
    inclusions: [
      'Delhi–Manali–Delhi Semi-Sleeper AC Volvo or Private Cab',
      '4 Nights 4-star mountain-view resort stay in Manali & Kasol',
      'Breakfast & dinner buffet every day',
      'Private sightseeing Dzire / Innova for local Himachal transfers',
    ],
    exclusions: [
      'Adventure activity tickets (paragliding, skiing, rafting)',
      'Rohtang Pass permit if snow-open',
    ],
    itinerary: [
      { day: 'Day 1', title: 'Arrival in Manali & Local Heritage Walk', desc: 'Check-in to pine-view hotel, visit Hidimba Devi Temple, Vashisht hot springs & Mall Road.' },
      { day: 'Day 2', title: 'Solang Valley, Atal Tunnel & Sissu', desc: 'Full day snow excursion through Atal Tunnel to Lahaul’s Sissu waterfall and Solang ropeway.' },
      { day: 'Day 3', title: 'Kullu Valley & Naggar Castle', desc: 'Optional Beas river rafting, Kullu shawl weaving co-op & heritage Naggar Castle.' },
      { day: 'Day 4', title: 'Kasol & Manikaran Gurudwara', desc: 'Drive along Parvati Valley, visit Manikaran hot springs and chill at Chalal riverside.' },
      { day: 'Day 5', title: 'Leisure Morning & Departure', desc: 'Old Manali café breakfast & evening Volvo / cab transfer back.' },
    ],
  },
  {
    id: 'rishikesh-mussoorie-dhanaulti',
    title: 'Rishikesh, Mussoorie & Landour Trail',
    shortName: 'Rishikesh & Mussoorie, UK',
    state: 'Uttarakhand',
    category: 'Adventure',
    durationDays: 4,
    durationLabel: '4 Days / 3 Nights',
    pricePerPerson: 9499,
    originalPrice: 11999,
    rating: 4.9,
    reviewsCount: 412,
    bestSeason: 'Sept – June',
    pickupCities: ['Delhi NCR', 'Haridwar', 'Dehradun Airport'],
    image: destRishikesh,
    highlights: [
      '16 km Ganga White-Water Rafting',
      'Parmarth Niketan Evening Ganga Aarti',
      'Landour Bakehouse & Sister’s Bazaar',
      'Dhanaulti Eco Park & Sunset Ridge',
    ],
    inclusions: [
      'AC Private Cab from Delhi / Dehradun for 4 Days',
      '1 Night Riverside Camp in Shivpuri + 2 Nights Mussoorie Hotel',
      '16 km Rafting session with certified river guide & safety gear',
      'Daily breakfast & dinner + evening campfire snacks',
    ],
    exclusions: [
      'Mussoorie Ropeway & Camel’s Back entry fees',
      'Personal café dining in Landour',
    ],
    itinerary: [
      { day: 'Day 1', title: 'Delhi to Rishikesh • Ganga Aarti', desc: 'Check into riverside camp, explore Laxman Jhula & attend sunset Ganga Aarti at Triveni Ghat.' },
      { day: 'Day 2', title: 'Ganga Rafting & Drive to Mussoorie', desc: 'Morning 16km thrilling rafting from Shivpuri, followed by scenic hill drive to Queen of Hills.' },
      { day: 'Day 3', title: 'Landour Heritage Walk & Dhanaulti', desc: 'Morning walk to Char Dukan, Lal Tibba viewpoint, and cedar trails of Dhanaulti.' },
      { day: 'Day 4', title: 'Kempty Falls & Return Transfer', desc: 'Morning mountain views before scenic descent to Dehradun / Delhi.' },
    ],
  },
  {
    id: 'nainital-corbett-bhimtal',
    title: 'Nainital, Bhimtal & Jim Corbett Safari',
    shortName: 'Nainital & Corbett, UK',
    state: 'Uttarakhand',
    category: 'Family & Couples',
    durationDays: 5,
    durationLabel: '5 Days / 4 Nights',
    pricePerPerson: 12499,
    originalPrice: 15499,
    rating: 4.8,
    reviewsCount: 289,
    bestSeason: 'All Year',
    pickupCities: ['Delhi NCR', 'Kathgodam Railway Station'],
    image: destNainital,
    highlights: [
      'Naini Lake Sunset Yachting & Mall Road',
      'Jim Corbett Open Gypsy Jungle Safari',
      'Kainchi Dham Neem Karoli Ashram',
      'Bhimtal & Sattal Hidden Emerald Lakes',
    ],
    inclusions: [
      'Private AC Sedan / Ertiga for entire Kumaon circuit',
      '2 Nights Lake-View Boutique Hotel in Nainital + 2 Nights Jungle Resort',
      '1 Pre-booked Jim Corbett Morning Gypsy Safari Permit',
      'Daily breakfast & dinner at hotels',
    ],
    exclusions: [
      'Lake boating tickets & Snow View cable car',
      'Camera charges inside Corbett National Park',
    ],
    itinerary: [
      { day: 'Day 1', title: 'Delhi / Kathgodam to Nainital', desc: 'Drive into Kumaon hills, evening stroll on Mall Road and sunset boating on Naini Lake.' },
      { day: 'Day 2', title: 'Lake Tour: Bhimtal, Sattal & Naukuchiatal', desc: 'Visit Kainchi Dham temple, Sattal pine lakes and paragliding viewpoint at Naukuchiatal.' },
      { day: 'Day 3', title: 'Nainital Viewpoints to Jim Corbett', desc: 'Snow View & Lover’s Point morning, then descend to Ramnagar wildlife resort.' },
      { day: 'Day 4', title: 'Morning Jungle Safari & Kosi River', desc: 'Early 6 AM open gypsy safari in Bijrani/Jhirna zone spotting deer, elephants & tigers.' },
      { day: 'Day 5', title: 'Garjiya Temple & Return', desc: 'Relaxed resort breakfast and comfortable drive back to Delhi.' },
    ],
  },
  {
    id: 'shimla-kinnaur-sangla',
    title: 'Shimla, Sangla & Chitkul Apple Country',
    shortName: 'Shimla & Kinnaur, HP',
    state: 'Himachal Pradesh',
    category: 'Nature & Leisure',
    durationDays: 6,
    durationLabel: '6 Days / 5 Nights',
    pricePerPerson: 14499,
    originalPrice: 17499,
    rating: 4.9,
    reviewsCount: 196,
    bestSeason: 'March – November',
    pickupCities: ['Chandigarh', 'Kalka Toy Train', 'Delhi NCR'],
    image: destShimla,
    highlights: [
      'The Ridge, Christ Church & Mashobra Pines',
      'Sarahan Bhimakali Heritage Temple',
      'Chitkul — India’s Last Village on Baspa River',
      'Kalpa Sunrise over Kinnaur Kailash',
    ],
    inclusions: [
      'Private Innova / Etios with experienced Kinnaur route driver',
      '5 Nights heritage hotels & apple-orchard cottages',
      'Daily Himachali breakfast & dinner',
      'All state taxes, toll, parking & local Shimla desk support',
    ],
    exclusions: [
      'Kalka-Shimla Toy Train ticket (can be added on request)',
      'Personal shopping & lunch',
    ],
    itinerary: [
      { day: 'Day 1', title: 'Chandigarh / Kalka to Shimla', desc: 'Ascend pine-covered Shivalik hills, evening walk at The Ridge & Lakkar Bazaar.' },
      { day: 'Day 2', title: 'Shimla – Kufri – Narkanda – Sarahan', desc: 'Pass Hatu Peak apple orchards to reach peaceful Sarahan.' },
      { day: 'Day 3', title: 'Sarahan to Sangla Valley', desc: 'Morning darshan at Bhimakali temple, then drive into dramatic Baspa canyon.' },
      { day: 'Day 4', title: 'Chitkul Excursion & Kalpa', desc: 'Explore Chitkul village and check into Kalpa facing 6,050m Kinnaur Kailash.' },
      { day: 'Day 5', title: 'Kalpa – Suicide Point – Rampur', desc: 'Leisure morning over Kinnaur peaks, drive back along Sutlej to Rampur Palace heritage stay.' },
      { day: 'Day 6', title: 'Return to Chandigarh / Delhi', desc: 'Scenic descent via Narkanda and Shimla bypass.' },
    ],
  },
  {
    id: 'kedarnath-badrinath-do-dham',
    title: 'Kedarnath & Badrinath Do Dham Yatra',
    shortName: 'Kedarnath & Badrinath, UK',
    state: 'Uttarakhand',
    category: 'Spiritual',
    durationDays: 6,
    durationLabel: '6 Days / 5 Nights',
    pricePerPerson: 16999,
    originalPrice: 19999,
    rating: 4.9,
    reviewsCount: 475,
    bestSeason: 'May – June, Sept – Oct',
    pickupCities: ['Haridwar', 'Rishikesh', 'Dehradun Airport'],
    image: destKedarnath,
    highlights: [
      'VIP Registration & Yatra Pass Assistance',
      'Kedarnath Ji Morning Darshan',
      'Badrinath Dham & Tapt Kund Hot Spring',
      'Mana — First Indian Village & Devprayag Sangam',
    ],
    inclusions: [
      'Dedicated Garhwal Cab / Tempo Traveller from Haridwar',
      '5 Nights clean family-friendly hotels (Guptkashi, Kedarnath base, Badrinath)',
      'Pure vegetarian sattvic breakfast & dinner throughout',
      'Official Uttarakhand Yatra Registration & route coordinator',
    ],
    exclusions: [
      'Pony, Palki or Helicopter shuttle tickets (assisted at actuals)',
      'VIP temple puja slips',
    ],
    itinerary: [
      { day: 'Day 1', title: 'Haridwar to Guptkashi via Devprayag', desc: 'Witness the sacred confluence of Alaknanda and Bhagirathi rivers en route to Guptkashi.' },
      { day: 'Day 2', title: 'Sonprayag to Kedarnath Ji', desc: 'Morning transfer to Gaurikund for the scenic 16km trek or pre-booked heli flight. Evening Aarti.' },
      { day: 'Day 3', title: 'Kedarnath Darshan & Descent to Sitapur', desc: 'Early morning Abhishekam darshan followed by peaceful descent.' },
      { day: 'Day 4', title: 'Guptkashi to Badrinath via Joshimath', desc: 'Drive through Chopta/Pipalkoti forests to Badrinath Dham for evening Swarna Aarti.' },
      { day: 'Day 5', title: 'Badrinath Darshan & Mana Village to Rudraprayag', desc: 'Holy dip at Tapt Kund, visit Vyas Gufa & Bhim Pul in Mana.' },
      { day: 'Day 6', title: 'Rudraprayag to Haridwar Drop', desc: 'Pass Rishikesh with blessed memories and evening drop at Haridwar.' },
    ],
  },
];

export const CAB_OPTIONS = [
  { name: 'Dzire / Etios Sedan (1–4 Guests)', rate: '₹3,200 / day' },
  { name: 'Innova Crysta SUV (4–6 Guests)', rate: '₹5,400 / day' },
  { name: 'Force Traveller 12-Seater (Groups)', rate: '₹7,800 / day' },
  { name: 'Delhi–Manali / Shimla AC Volvo', rate: '₹1,450 / seat' },
];

export const STAY_OPTIONS = [
  { name: 'Heritage Pine Cottages, Shimla & Mashobra', rate: '₹4,200 / night' },
  { name: 'Riverside Swiss Luxury Tents, Kasol & Rishikesh', rate: '₹3,600 / night' },
  { name: 'Snow-View Boutique Chalets, Manali', rate: '₹4,900 / night' },
  { name: 'Naini Lakefront Rooms, Nainital', rate: '₹4,500 / night' },
];

export const TESTIMONIALS = [
  {
    name: 'Aarav & Meera Kulkarni',
    city: 'Pune, Maharashtra',
    trip: 'Spiti Valley 7D Expedition',
    quote:
      'Because Himyatra operates directly out of Shimla, our driver knew every hairpin turn in Kinnaur and Spiti. When snow hit Kunzum Pass, their backup plan kept us warm and safe in Kaza.',
    rating: 5,
  },
  {
    name: 'Rohan Malhotra & Family',
    city: 'Gurugram, Haryana',
    trip: 'Nainital & Jim Corbett 5D',
    quote:
      'Zero hidden charges, spotless Innova Crysta, and pre-booked Bijrani safari permits ready on arrival. My parents loved the lakeside rooms in Nainital.',
    rating: 5,
  },
  {
    name: 'Sneha Nair & Friends',
    city: 'Bengaluru, Karnataka',
    trip: 'Manali, Solang & Kasol 5D',
    quote:
      'Seamless Volvo coordination from Delhi ISBT right up to our Manali chalet. The Atal Tunnel + Sissu day trip was the highlight of our winter break.',
    rating: 5,
  },
];

export const FAQS = [
  {
    q: 'Where is Himyatra based and do you handle pickups from Delhi & Chandigarh?',
    a: 'Our operations headquarters is on Mall Road, Shimla (Himachal Pradesh) with a regional Garhwal desk in Rishikesh (Uttarakhand). We arrange daily pickups from Delhi NCR, Chandigarh, Kalka, Pathankot, Haridwar, and Dehradun.',
  },
  {
    q: 'Can we customize an existing Himachal or Uttarakhand tour package?',
    a: 'Yes! Every itinerary can be tailored for family pace, honeymoon surprises, senior-citizen comfort, or college/corporate group sizes. Just click "Reserve" on any tour and add your custom preferences.',
  },
  {
    q: 'How does the inquiry and booking process work?',
    a: 'Send an inquiry online with zero upfront payment lock-in. Our Shimla trip specialist calls within 30 minutes to confirm hotel and cab availability and share your finalized itinerary.',
  },
  {
    q: 'Are your drivers experienced in high-altitude Himalayan terrain?',
    a: '100% of our fleet drivers are Himachal & Uttarakhand locals with minimum 7+ years of hill-driving certification, carrying snow chains and medical oxygen on Spiti & Kedarnath routes.',
  },
];
