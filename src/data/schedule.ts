import { Batch, Passenger } from '@/types';

const mockBoardingList: Passenger[] = [
  { id: 'p001', name: '张明华', relation: '逝者', idCard: '310101194501011234', phone: '', type: 'deceased' },
  { id: 'p002', name: '张伟', relation: '儿子', idCard: '310101197001011234', phone: '13800138001', type: 'family' },
  { id: 'p003', name: '王芳', relation: '儿媳', idCard: '310102197202022345', phone: '13800138002', type: 'family' },
  { id: 'p004', name: '张小华', relation: '孙子', idCard: '310101199503033456', phone: '13800138003', type: 'family' },
  { id: 'p005', name: '王建国', relation: '逝者', idCard: '310103194804044567', phone: '', type: 'deceased' },
  { id: 'p006', name: '王丽', relation: '女儿', idCard: '310103197505055678', phone: '13700137001', type: 'family' },
  { id: 'p007', name: '李军', relation: '女婿', idCard: '310104197306066789', phone: '13700137002', type: 'family' }
];

export const mockBatches: Batch[] = [
  {
    id: 'batch001',
    name: '2024年春季第1批次',
    date: '2024-03-15',
    time: '09:00',
    vesselName: '海葬一号',
    vesselId: 'v001',
    departurePort: '吴淞口国际邮轮港',
    seaArea: '长江口海域',
    maxCapacity: 50,
    currentCount: 36,
    status: 'upcoming',
    boardingList: mockBoardingList.slice(0, 7)
  },
  {
    id: 'batch002',
    name: '2024年春季第2批次',
    date: '2024-04-10',
    time: '09:30',
    vesselName: '海葬二号',
    vesselId: 'v002',
    departurePort: '吴淞口国际邮轮港',
    seaArea: '东海海域',
    maxCapacity: 60,
    currentCount: 28,
    status: 'upcoming',
    boardingList: []
  },
  {
    id: 'batch003',
    name: '2024年春季第3批次',
    date: '2024-05-08',
    time: '08:30',
    vesselName: '海葬一号',
    vesselId: 'v001',
    departurePort: '吴淞口国际邮轮港',
    seaArea: '杭州湾海域',
    maxCapacity: 50,
    currentCount: 45,
    status: 'upcoming',
    boardingList: []
  },
  {
    id: 'batch004',
    name: '2024年冬季第6批次',
    date: '2024-01-20',
    time: '10:00',
    vesselName: '海葬一号',
    vesselId: 'v001',
    departurePort: '吴淞口国际邮轮港',
    seaArea: '长江口海域',
    maxCapacity: 50,
    currentCount: 50,
    status: 'completed',
    boardingList: mockBoardingList
  },
  {
    id: 'batch005',
    name: '2024年冬季第7批次',
    date: '2024-02-05',
    time: '09:00',
    vesselName: '海葬二号',
    vesselId: 'v002',
    departurePort: '吴淞口国际邮轮港',
    seaArea: '东海海域',
    maxCapacity: 60,
    currentCount: 60,
    status: 'completed',
    boardingList: mockBoardingList
  }
];

export const getBatchList = (status?: string): Promise<Batch[]> => {
  if (status && status !== 'all') {
    return Promise.resolve(mockBatches.filter(b => b.status === status));
  }
  return Promise.resolve(mockBatches);
};

export const getBatchDetail = (id: string): Promise<Batch | undefined> => {
  return Promise.resolve(mockBatches.find(b => b.id === id));
};

export const getBoardingList = (batchId: string): Promise<Passenger[]> => {
  const batch = mockBatches.find(b => b.id === batchId);
  return Promise.resolve(batch?.boardingList || []);
};
