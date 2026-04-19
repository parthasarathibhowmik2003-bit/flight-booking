export interface UserProfile {
  uid: string;
  email: string;
  displayName: string;
  passportNumber?: string;
  nationality?: string;
  phoneNumber?: string;
}

export type FlightStatus = 'Scheduled' | 'On Time' | 'Delayed' | 'Boarding' | 'Landed' | 'Cancelled';

export interface Flight {
  id: string;
  flightNumber: string;
  airline: string;
  origin: string;
  destination: string;
  departureTime: string; // ISO String
  arrivalTime: string;   // ISO String
  status: FlightStatus;
  gate: string;
  terminal: string;
  price: number;
}

export interface Booking {
  id: string;
  bookingId: string;
  userId: string;
  flightId: string;
  passengerName: string;
  passengerPassport: string;
  seatNumber: string;
  status: 'Confirmed' | 'Cancelled';
  createdAt: any; // Firestore Timestamp
}

export interface AirlineInfo {
  id: string;
  name: string;
  logo: string;
  description: string;
  destinations: string[];
}

export interface AirportService {
  id: string;
  name: string;
  category: 'Lounge' | 'Shopping' | 'Food' | 'Parking' | 'Other';
  description: string;
  location: string;
  image: string;
}
