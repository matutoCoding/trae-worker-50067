import { MemorialRecord, CeremonyStep, AnniversaryCeremony } from '@/types';

export const mockCeremonySteps: CeremonyStep[] = [
  {
    id: 's1',
    step: 1,
    title: '登船启程',
    description: '家属携带骨灰盒登船，船只缓缓驶离码头，驶向大海',
    duration: '30分钟',
    status: 'completed'
  },
  {
    id: 's2',
    step: 2,
    title: '默哀仪式',
    description: '全体人员默哀三分钟，表达对逝者的深切缅怀',
    duration: '5分钟',
    status: 'completed'
  },
  {
    id: 's3',
    step: 3,
    title: '宣读祭文',
    description: '由司仪宣读祭文，追忆逝者生平，寄托哀思',
    duration: '10分钟',
    status: 'current'
  },
  {
    id: 's4',
    step: 4,
    title: '撒海仪式',
    description: '家属亲手将骨灰撒入大海，让逝者魂归自然',
    duration: '20分钟',
    status: 'pending'
  },
  {
    id: 's5',
    step: 5,
    title: '鲜花祭奠',
    description: '将鲜花瓣撒入海中，表达对逝者的美好祝愿',
    duration: '10分钟',
    status: 'pending'
  },
  {
    id: 's6',
    step: 6,
    title: '返程返航',
    description: '仪式结束，船只缓缓返回码头',
    duration: '30分钟',
    status: 'pending'
  }
];

export const mockMemorialRecords: MemorialRecord[] = [
  {
    id: 'm001',
    deceasedName: '张明华',
    ceremonyDate: '2024-01-20',
    seaArea: '长江口海域',
    coordinate: {
      longitude: 121.5678,
      latitude: 31.2345
    },
    certificateNo: 'HZ20240120001',
    photoUrl: 'https://picsum.photos/id/1025/200/200',
    epitaph: '一生勤劳善良，永远活在我们心中'
  },
  {
    id: 'm002',
    deceasedName: '王建国',
    ceremonyDate: '2023-12-15',
    seaArea: '东海海域',
    coordinate: {
      longitude: 122.3456,
      latitude: 30.8901
    },
    certificateNo: 'HZ20231215008',
    photoUrl: 'https://picsum.photos/id/1012/200/200',
    epitaph: '音容宛在，永别难忘'
  }
];

export const mockAnniversaryCeremonies: AnniversaryCeremony[] = [
  {
    id: 'a001',
    name: '2024年清明节共祭',
    date: '2024-04-04',
    type: '清明共祭',
    description: '清明时节，共同缅怀逝去的亲人，寄托哀思',
    location: '吴淞口国际邮轮港',
    maxParticipants: 200,
    currentCount: 156
  },
  {
    id: 'a002',
    name: '2024年中元节共祭',
    date: '2024-08-18',
    type: '中元共祭',
    description: '中元节期间，举行集体共祭仪式，超度逝者',
    location: '东海海域',
    maxParticipants: 100,
    currentCount: 45
  },
  {
    id: 'a003',
    name: '2024年冬至共祭',
    date: '2024-12-21',
    type: '冬至共祭',
    description: '冬至大如年，共同祭奠先人，传承孝道文化',
    location: '吴淞口国际邮轮港',
    maxParticipants: 150,
    currentCount: 32
  }
];

export const getCeremonySteps = (): Promise<CeremonyStep[]> => {
  return Promise.resolve(mockCeremonySteps);
};

export const getMemorialRecords = (): Promise<MemorialRecord[]> => {
  return Promise.resolve(mockMemorialRecords);
};

export const getMemorialDetail = (id: string): Promise<MemorialRecord | undefined> => {
  return Promise.resolve(mockMemorialRecords.find(m => m.id === id));
};

export const getAnniversaryCeremonies = (): Promise<AnniversaryCeremony[]> => {
  return Promise.resolve(mockAnniversaryCeremonies);
};
