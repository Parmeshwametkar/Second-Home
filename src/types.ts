export type UserRole = 'GUEST' | 'CUSTOMER' | 'OWNER' | 'PROVIDER' | 'ADMIN' | 'SUPER_ADMIN';

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: UserRole;
  avatar: string;
  walletBalance: number;
  isVerified: boolean;
  kycStatus: 'PENDING' | 'APPROVED' | 'REJECTED' | 'NOT_STARTED';
  createdAt: string;
}

export interface Property {
  id: string;
  title: string;
  description: string;
  type: 'Apartment' | 'PG' | 'Hostel' | 'Flat' | 'House' | 'Villa' | 'Co-living';
  location: string;
  city: string;
  price: number; // Monthly rent
  deposit: number;
  rating: number;
  reviewsCount: number;
  images: string[];
  videoUrl?: string;
  panoramicImage?: string; // 360 view simulation
  amenities: string[];
  genderPreference: 'Male' | 'Female' | 'Unisex' | 'None';
  availability: 'Available' | 'Occupied' | 'Booking Pending';
  ownerId: string;
  ownerName: string;
  ownerPhone: string;
  ownerAvatar: string;
  nearbyColleges: string[];
  nearbyOffices: string[];
  nearbyMetro: string[];
  nearbyHospitals: string[];
  nearbyRestaurants: string[];
  areaSafetyScore: number; // out of 100
  walkabilityScore: number;
  noiseLevel: 'Low' | 'Medium' | 'High';
}

export interface HomeService {
  id: string;
  title: string;
  category: 'Cleaning' | 'Laundry' | 'Cook' | 'Electrician' | 'Plumber' | 'Painter' | 'AC Repair' | 'Movers' | 'WiFi' | 'Salon' | 'Tutor' | 'Pet Care' | 'Housekeeping' | 'Maintenance';
  description: string;
  price: number; // Base rate
  unit: 'hour' | 'visit' | 'service';
  rating: number;
  reviewsCount: number;
  image: string;
  providerId: string;
  providerName: string;
  providerAvatar: string;
  availability: string[]; // ['Mon', 'Tue', 'Wed', 'Thu', 'Fri']
}

export interface Booking {
  id: string;
  type: 'PROPERTY' | 'SERVICE';
  targetId: string; // Property ID or Service ID
  targetName: string;
  targetImage: string;
  userId: string;
  userName: string;
  startDate: string;
  endDate?: string; // Empty for service
  timeSlot?: string; // For service
  status: 'PENDING' | 'CONFIRMED' | 'COMPLETED' | 'CANCELLED';
  amount: number;
  paymentStatus: 'PAID' | 'UNPAID' | 'REFUNDED';
  paymentMethod?: 'STRIPE' | 'RAZORPAY' | 'UPI' | 'WALLET';
  createdAt: string;
}

export interface Review {
  id: string;
  targetId: string; // Property ID or Service ID
  userId: string;
  userName: string;
  userAvatar: string;
  rating: number;
  comment: string;
  date: string;
  photos?: string[];
  helpfulVotes: number;
  replies?: Array<{
    author: string;
    comment: string;
    date: string;
  }>;
}

export interface ChatMessage {
  id: string;
  senderId: string;
  senderName: string;
  receiverId: string;
  text: string;
  timestamp: string;
  fileUrl?: string;
  fileType?: 'image' | 'pdf' | 'document';
  isRead: boolean;
}

export interface SystemLog {
  id: string;
  timestamp: string;
  level: 'INFO' | 'WARN' | 'ERROR';
  category: 'AUTH' | 'PAYMENT' | 'PROPERTY' | 'SERVICE' | 'SYSTEM';
  message: string;
}

export interface Invoice {
  id: string;
  bookingId: string;
  userId: string;
  userName: string;
  userEmail: string;
  targetName: string;
  amount: number;
  tax: number;
  discount: number;
  total: number;
  paymentMethod: string;
  createdAt: string;
}
