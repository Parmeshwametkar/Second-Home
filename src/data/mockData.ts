import { Property, HomeService, User, Booking, Review, ChatMessage, SystemLog, Invoice } from '../types';

export const mockUsers: User[] = [
  {
    id: 'usr-1',
    name: 'Sarah Jenkins',
    email: 'sarah.j@example.com',
    phone: '+1 (555) 019-2834',
    role: 'CUSTOMER',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150',
    walletBalance: 2450.00,
    isVerified: true,
    kycStatus: 'APPROVED',
    createdAt: '2025-01-15'
  },
  {
    id: 'usr-2',
    name: 'David Sterling',
    email: 'david@sterlingvillas.com',
    phone: '+1 (555) 043-9922',
    role: 'OWNER',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150',
    walletBalance: 12800.50,
    isVerified: true,
    kycStatus: 'APPROVED',
    createdAt: '2024-11-01'
  },
  {
    id: 'usr-3',
    name: 'Alex Rivera',
    email: 'alex.rivera@proclean.com',
    phone: '+1 (555) 077-4411',
    role: 'PROVIDER',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150',
    walletBalance: 620.00,
    isVerified: true,
    kycStatus: 'APPROVED',
    createdAt: '2025-02-10'
  },
  {
    id: 'usr-4',
    name: 'Elena Rostova',
    email: 'elena.r@secondhome.com',
    role: 'ADMIN',
    phone: '+1 (555) 099-8800',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=150',
    walletBalance: 0.00,
    isVerified: true,
    kycStatus: 'APPROVED',
    createdAt: '2024-05-01'
  }
];

export const mockProperties: Property[] = [
  {
    id: 'prop-1',
    title: 'The Sterling Heights Luxury Suite',
    description: 'Experience absolute elegance in this fully furnished premium duplex apartment. Located in the heart of the tech corridor, featuring double-height glass walls, fully integrated automated smart home systems, a private hot tub, and state-of-the-art designer finishes.',
    type: 'Apartment',
    location: 'Silicon Boulevard, Sector 5, Bangalore',
    city: 'Bangalore',
    price: 1200,
    deposit: 2400,
    rating: 4.9,
    reviewsCount: 38,
    images: [
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1502005229762-fc1b2b812ca5?auto=format&fit=crop&q=80&w=800'
    ],
    videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
    panoramicImage: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&q=80&w=1600',
    amenities: ['24/7 Security', 'Gym', 'Infinity Pool', 'High Speed WiFi', 'Power Backup', 'Smart Lock', 'EV Charger', 'Covered Parking'],
    genderPreference: 'None',
    availability: 'Available',
    ownerId: 'usr-2',
    ownerName: 'David Sterling',
    ownerPhone: '+1 (555) 043-9922',
    ownerAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150',
    nearbyColleges: ['Indian Institute of Science (IISc)', 'RV College of Engineering'],
    nearbyOffices: ['Manyata Tech Park', 'Prestige Tech Center', 'Google Bangalore HQ'],
    nearbyMetro: ['Indiranagar Metro Station (0.4 km)', 'Halasuru Metro Station (1.2 km)'],
    nearbyHospitals: ['Manipal Hospital (0.8 km)', 'Apollo Clinic (1.5 km)'],
    nearbyRestaurants: ['The Toit Microbrewery', 'Truffles Bistro', 'Eshanya Fine Dining'],
    areaSafetyScore: 94,
    walkabilityScore: 88,
    noiseLevel: 'Low'
  },
  {
    id: 'prop-2',
    title: 'Serene Co-Living Co-educational PG',
    description: 'Perfect for students and young professionals seeking a supportive and luxury community. This fully managed premium PG offers individual study desks, multi-cuisine catering, biometric access controls, a dedicated communal rooftop terrace, and routine weekly housekeeping services.',
    type: 'PG',
    location: 'Koramangala 4th Block, Bangalore',
    city: 'Bangalore',
    price: 350,
    deposit: 500,
    rating: 4.7,
    reviewsCount: 124,
    images: [
      'https://images.unsplash.com/photo-1554995207-c18c203602cb?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1598928506311-c55ded91a20c?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&q=80&w=800'
    ],
    videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
    panoramicImage: 'https://images.unsplash.com/photo-1554995207-c18c203602cb?auto=format&fit=crop&q=80&w=1600',
    amenities: ['Buffet Meals Included', 'Weekly Laundry', 'High Speed WiFi', 'Gaming Room', 'Biometric Access', 'Air Conditioning', 'Study Lounge'],
    genderPreference: 'Unisex',
    availability: 'Available',
    ownerId: 'usr-2',
    ownerName: 'David Sterling',
    ownerPhone: '+1 (555) 043-9922',
    ownerAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150',
    nearbyColleges: ['Christ University (0.2 km)', 'St. John’s Medical College'],
    nearbyOffices: ['Embassy GolfLinks', 'Wipro Tech Park'],
    nearbyMetro: ['Trinity Metro Station (2.5 km)'],
    nearbyHospitals: ['St. John’s Hospital (0.5 km)'],
    nearbyRestaurants: ['Prost Brewpub', 'The Hole in the Wall Cafe'],
    areaSafetyScore: 90,
    walkabilityScore: 92,
    noiseLevel: 'Medium'
  },
  {
    id: 'prop-3',
    title: 'Aditya Girls Luxury Hostel & Suites',
    description: 'A highly secure, premium-class hostel with 3-tier security, luxury double-sharing air-conditioned rooms, healthy organic meals, in-house laundry systems, study halls, and an on-call medical room. Specially optimized for women safety and dynamic learning environment.',
    type: 'Hostel',
    location: 'University Avenue, Sector 2, Noida',
    city: 'Noida',
    price: 250,
    deposit: 300,
    rating: 4.8,
    reviewsCount: 79,
    images: [
      'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1560185127-6a2806647f81?auto=format&fit=crop&q=80&w=800'
    ],
    amenities: ['3-Tier Security', 'Female Security Guards', 'Meal Plans', 'Biometric Access', 'Study Labs', 'Gym', '24/7 Wardens'],
    genderPreference: 'Female',
    availability: 'Available',
    ownerId: 'usr-2',
    ownerName: 'David Sterling',
    ownerPhone: '+1 (555) 043-9922',
    ownerAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150',
    nearbyColleges: ['Amity University (0.5 km)', 'Sharda University'],
    nearbyOffices: ['HCL Technologies', 'Unitech Infospace'],
    nearbyMetro: ['Noida Sector 18 Metro (1.1 km)'],
    nearbyHospitals: ['Max Super Speciality Hospital (2.0 km)'],
    nearbyRestaurants: ['Bikanervala Noida', 'The Chili’s Bar & Grill'],
    areaSafetyScore: 96,
    walkabilityScore: 85,
    noiseLevel: 'Low'
  },
  {
    id: 'prop-4',
    title: 'The Grand Crest Hillside Villa',
    description: 'Elevate your standard of living with this palatial 5-bedroom luxury estate featuring an architectural infinity pool, private theater room, manicured gardens, separate staff quarters, and high-security smart perimeter control. Fully-serviced high-end paradise.',
    type: 'Villa',
    location: 'Emerald Hills Estates, Pune',
    city: 'Pune',
    price: 3200,
    deposit: 6000,
    rating: 5.0,
    reviewsCount: 14,
    images: [
      'https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=800'
    ],
    amenities: ['Private Infinity Pool', 'Cinema Room', 'Wine Cellar', 'Chef & Maid Service', 'Smart Automation', 'Solar Powered Grid', 'Private Gated Security'],
    genderPreference: 'None',
    availability: 'Available',
    ownerId: 'usr-2',
    ownerName: 'David Sterling',
    ownerPhone: '+1 (555) 043-9922',
    ownerAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150',
    nearbyColleges: ['FLAME University', 'Symbiosis International University'],
    nearbyOffices: ['Hinjewadi IT Park Phase 3', 'Panchshil Tech Park'],
    nearbyMetro: ['Hinjewadi Metro Station (1.8 km)'],
    nearbyHospitals: ['Ruby Hall Clinic (3.0 km)'],
    nearbyRestaurants: ['The Sky Pavilion', 'Spice Kitchen Fine Dining'],
    areaSafetyScore: 98,
    walkabilityScore: 70,
    noiseLevel: 'Low'
  }
];

export const mockServices: HomeService[] = [
  {
    id: 'serv-1',
    title: 'Eco-Friendly Elite Deep Cleaning',
    category: 'Cleaning',
    description: 'Ultra-hygienic deep cleaning service using 100% biodegradable premium materials. Includes carpet vacuuming, kitchen sanitization, window polishing, floor buffing, and complete bathroom steam sterilization.',
    price: 49,
    unit: 'visit',
    rating: 4.9,
    reviewsCount: 312,
    image: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&q=80&w=400',
    providerId: 'usr-3',
    providerName: 'Alex Rivera',
    providerAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150',
    availability: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
  },
  {
    id: 'serv-2',
    title: 'Express Antibacterial Laundry & Steam Press',
    category: 'Laundry',
    description: 'Premium weight-based laundry and steam press service with sanitized water and non-irritating, hypoallergenic detergents. Free door-to-door express pickup and prompt 24-hour delivery guaranteed.',
    price: 15,
    unit: 'service',
    rating: 4.6,
    reviewsCount: 184,
    image: 'https://images.unsplash.com/photo-1545173168-9f1947eebd01?auto=format&fit=crop&q=80&w=400',
    providerId: 'usr-3',
    providerName: 'Alex Rivera',
    providerAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150',
    availability: ['Mon', 'Wed', 'Fri', 'Sun']
  },
  {
    id: 'serv-3',
    title: 'Smarter WiFi Mesh Configuration & Diagnosis',
    category: 'WiFi',
    description: 'Certified system engineers to install, optimize, and expand high-speed internet and local home network coverage. Solve signal dead zones, set up robust parental controls, and configure secure router firewalls.',
    price: 35,
    unit: 'hour',
    rating: 4.8,
    reviewsCount: 96,
    image: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&q=80&w=400',
    providerId: 'usr-3',
    providerName: 'Alex Rivera',
    providerAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150',
    availability: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri']
  },
  {
    id: 'serv-4',
    title: 'Sartorial Hair Styling & Facial at Home',
    category: 'Salon',
    description: 'Relax and unwind with elite professional hair-styling, blowouts, charcoal organic facials, and grooming services provided directly in the comfort of your second home by award-winning certified salon artists.',
    price: 65,
    unit: 'visit',
    rating: 4.7,
    reviewsCount: 73,
    image: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&q=80&w=400',
    providerId: 'usr-3',
    providerName: 'Alex Rivera',
    providerAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150',
    availability: ['Fri', 'Sat', 'Sun']
  },
  {
    id: 'serv-5',
    title: 'Certified HVAC & Smart Air Conditioning Servicing',
    category: 'AC Repair',
    description: 'Deep high-pressure wet washing, gas charging diagnostics, leakage fixes, and smart thermostat sync for central AC and split systems. Performed by licensed certified HVAC experts.',
    price: 40,
    unit: 'visit',
    rating: 4.9,
    reviewsCount: 204,
    image: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&q=80&w=400',
    providerId: 'usr-3',
    providerName: 'Alex Rivera',
    providerAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150',
    availability: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
  }
];

export const mockReviews: Review[] = [
  {
    id: 'rev-1',
    targetId: 'prop-1',
    userId: 'usr-1',
    userName: 'Sarah Jenkins',
    userAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150',
    rating: 5,
    comment: 'The suite is absolutely incredible! The home automation systems work flawlessly, the views of the city are breath-taking, and David has been an exceptional and extremely professional landlord. Perfect living space!',
    date: '2026-06-20',
    helpfulVotes: 12,
    replies: [
      {
        author: 'David Sterling',
        comment: 'Thank you Sarah! It is always a pleasure hosting tenants who take great care of the home. Glad you love the automation.',
        date: '2026-06-21'
      }
    ]
  },
  {
    id: 'rev-2',
    targetId: 'serv-1',
    userId: 'usr-1',
    userName: 'Sarah Jenkins',
    userAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150',
    rating: 5,
    comment: 'Alex and his team were prompt, extremely courteous, and left my apartment literally sparkling. The steam cleaning of the sofa set was remarkable. Highly recommend this service!',
    date: '2026-06-25',
    helpfulVotes: 8
  }
];

export const mockBookings: Booking[] = [
  {
    id: 'book-101',
    type: 'PROPERTY',
    targetId: 'prop-1',
    targetName: 'The Sterling Heights Luxury Suite',
    targetImage: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&q=80&w=800',
    userId: 'usr-1',
    userName: 'Sarah Jenkins',
    startDate: '2026-07-10',
    endDate: '2026-08-10',
    status: 'CONFIRMED',
    amount: 1200,
    paymentStatus: 'PAID',
    paymentMethod: 'WALLET',
    createdAt: '2026-07-02'
  },
  {
    id: 'book-102',
    type: 'SERVICE',
    targetId: 'serv-1',
    targetName: 'Eco-Friendly Elite Deep Cleaning',
    targetImage: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&q=80&w=400',
    userId: 'usr-1',
    userName: 'Sarah Jenkins',
    startDate: '2026-07-05',
    timeSlot: '10:00 AM - 01:00 PM',
    status: 'PENDING',
    amount: 49,
    paymentStatus: 'PAID',
    paymentMethod: 'STRIPE',
    createdAt: '2026-07-03'
  }
];

export const mockInvoices: Invoice[] = [
  {
    id: 'inv-9001',
    bookingId: 'book-101',
    userId: 'usr-1',
    userName: 'Sarah Jenkins',
    userEmail: 'sarah.j@example.com',
    targetName: 'The Sterling Heights Luxury Suite',
    amount: 1200,
    tax: 60,
    discount: 50,
    total: 1210,
    paymentMethod: 'WALLET',
    createdAt: '2026-07-02'
  }
];

export const mockLogs: SystemLog[] = [
  {
    id: 'log-1',
    timestamp: '2026-07-04T01:12:00Z',
    level: 'INFO',
    category: 'AUTH',
    message: 'User Sarah Jenkins (usr-1) successfully logged in via secured token authentication.'
  },
  {
    id: 'log-2',
    timestamp: '2026-07-04T01:30:22Z',
    level: 'INFO',
    category: 'PAYMENT',
    message: 'Secure wallet charge initiated: $1,200.00 charged for booking book-101.'
  }
];

export const mockChatMessages: ChatMessage[] = [
  {
    id: 'msg-1',
    senderId: 'usr-2',
    senderName: 'David Sterling',
    receiverId: 'usr-1',
    text: 'Hello Sarah! I see your booking for Sterling Heights. Welcome! Let me know if you need help with check-in details or setting up the smart locks.',
    timestamp: '2026-07-03T14:20:00Z',
    isRead: true
  },
  {
    id: 'msg-2',
    senderId: 'usr-1',
    senderName: 'Sarah Jenkins',
    receiverId: 'usr-2',
    text: 'Thank you David! I would love some instructions on setting up the smart door lock and linking my device to the ambient room settings.',
    timestamp: '2026-07-03T14:35:00Z',
    isRead: true
  },
  {
    id: 'msg-3',
    senderId: 'usr-2',
    senderName: 'David Sterling',
    receiverId: 'usr-1',
    text: 'Absolutely! I am sending over a PDF guide containing setup steps and the secure temporary access token. Let me know if you have any questions.',
    timestamp: '2026-07-03T14:40:00Z',
    isRead: false
  }
];
