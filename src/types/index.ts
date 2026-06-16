export interface Registration {
  id: string;
  batchId: string;
  batchName: string;
  deceasedName: string;
  deceasedGender: string;
  deceasedAge: number;
  relation: string;
  applicantName: string;
  applicantPhone: string;
  applicantIdCard: string;
  address: string;
  urnType: string;
  familyCount: number;
  status: 'pending' | 'approved' | 'rejected' | 'completed';
  createTime: string;
}

export interface Batch {
  id: string;
  name: string;
  date: string;
  time: string;
  vesselName: string;
  vesselId: string;
  departurePort: string;
  seaArea: string;
  maxCapacity: number;
  currentCount: number;
  status: 'upcoming' | 'ongoing' | 'completed';
  boardingList: Passenger[];
}

export interface Passenger {
  id: string;
  name: string;
  relation: string;
  idCard: string;
  phone: string;
  type: 'deceased' | 'family';
}

export interface Vessel {
  id: string;
  name: string;
  type: string;
  capacity: number;
  crewCount: number;
  length: number;
  status: 'available' | 'sailing' | 'maintenance';
  currentBatch?: string;
  nextMaintenance?: string;
}

export interface CeremonyStep {
  id: string;
  step: number;
  title: string;
  description: string;
  duration: string;
  status: 'pending' | 'current' | 'completed';
}

export interface MemorialRecord {
  id: string;
  deceasedName: string;
  ceremonyDate: string;
  seaArea: string;
  coordinate: {
    longitude: number;
    latitude: number;
  };
  certificateNo: string;
  photoUrl: string;
  epitaph: string;
  relation?: string;
  applicantName?: string;
}

export interface ReceptionService {
  id: string;
  type: string;
  name: string;
  description: string;
  price: number;
  icon: string;
}

export interface SubsidyApplication {
  id: string;
  applicantName: string;
  applicantPhone: string;
  idCard: string;
  bankName: string;
  bankAccount: string;
  deceasedName: string;
  relation: string;
  registrationId: string;
  status: 'pending' | 'approved' | 'rejected';
  amount: number;
  createTime: string;
  approveTime?: string;
}

export interface Feedback {
  id: string;
  registrationId: string;
  deceasedName?: string;
  batchName?: string;
  rating: number;
  content: string;
  suggestion: string;
  createTime: string;
}

export interface UrnType {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  material: string;
  ecoFriendly: boolean;
}

export interface AnniversaryCeremony {
  id: string;
  name: string;
  date: string;
  type: string;
  description: string;
  location: string;
  maxParticipants: number;
  currentCount: number;
}
