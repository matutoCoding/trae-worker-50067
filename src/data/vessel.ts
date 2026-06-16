import { Vessel } from '@/types';

export const mockVessels: Vessel[] = [
  {
    id: 'v001',
    name: '海葬一号',
    type: '中型海葬船',
    capacity: 50,
    crewCount: 8,
    length: 28,
    status: 'available',
    nextMaintenance: '2024-06-15'
  },
  {
    id: 'v002',
    name: '海葬二号',
    type: '大型海葬船',
    capacity: 60,
    crewCount: 10,
    length: 35,
    status: 'sailing',
    currentBatch: 'batch001'
  },
  {
    id: 'v003',
    name: '海葬三号',
    type: '中型海葬船',
    capacity: 45,
    crewCount: 7,
    length: 25,
    status: 'maintenance',
    nextMaintenance: '2024-03-01'
  },
  {
    id: 'v004',
    name: '永恒号',
    type: '豪华海葬船',
    capacity: 30,
    crewCount: 12,
    length: 32,
    status: 'available',
    nextMaintenance: '2024-07-20'
  }
];

export const getVesselList = (): Promise<Vessel[]> => {
  return Promise.resolve(mockVessels);
};

export const getVesselDetail = (id: string): Promise<Vessel | undefined> => {
  return Promise.resolve(mockVessels.find(v => v.id === id));
};

export const getAvailableVessels = (): Promise<Vessel[]> => {
  return Promise.resolve(mockVessels.filter(v => v.status === 'available'));
};
