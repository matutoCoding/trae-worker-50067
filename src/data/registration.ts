import { Registration, UrnType } from '@/types';

export const mockRegistrations: Registration[] = [
  {
    id: 'reg001',
    batchId: 'batch001',
    batchName: '2024年春季第1批次',
    deceasedName: '张明华',
    deceasedGender: '男',
    deceasedAge: 78,
    relation: '父子',
    applicantName: '张伟',
    applicantPhone: '13800138001',
    applicantIdCard: '310101196001011234',
    address: '上海市浦东新区张江路100号',
    urnType: 'urn001',
    familyCount: 3,
    status: 'approved',
    createTime: '2024-01-15 10:30:00'
  },
  {
    id: 'reg002',
    batchId: 'batch002',
    batchName: '2024年春季第2批次',
    deceasedName: '李淑芬',
    deceasedGender: '女',
    deceasedAge: 82,
    relation: '母女',
    applicantName: '李芳',
    applicantPhone: '13900139002',
    applicantIdCard: '310102195502022345',
    address: '上海市徐汇区衡山路200号',
    urnType: 'urn002',
    familyCount: 2,
    status: 'pending',
    createTime: '2024-02-10 14:20:00'
  },
  {
    id: 'reg003',
    batchId: 'batch001',
    batchName: '2024年春季第1批次',
    deceasedName: '王建国',
    deceasedGender: '男',
    deceasedAge: 75,
    relation: '父女',
    applicantName: '王丽',
    applicantPhone: '13700137003',
    applicantIdCard: '310103196503033456',
    address: '上海市静安区南京西路300号',
    urnType: 'urn001',
    familyCount: 4,
    status: 'completed',
    createTime: '2023-12-20 09:15:00'
  }
];

export const mockUrnTypes: UrnType[] = [
  {
    id: 'urn001',
    name: '标准可降解骨灰盒',
    description: '采用环保可降解材料制作，符合海洋环保要求，约30天自然降解',
    price: 0,
    image: 'https://picsum.photos/id/1025/300/300',
    material: '可降解纸质材料',
    ecoFriendly: true
  },
  {
    id: 'urn002',
    name: '鲜花瓣骨灰盒',
    description: '内置鲜花瓣装饰，造型精美，寄托美好祝愿，可完全降解',
    price: 280,
    image: 'https://picsum.photos/id/106/300/300',
    material: '可降解材料+鲜花瓣',
    ecoFriendly: true
  },
  {
    id: 'urn003',
    name: '莲花造型骨灰盒',
    description: '莲花造型设计，寓意圣洁美好，优质可降解材质',
    price: 580,
    image: 'https://picsum.photos/id/106/300/300',
    material: '可降解植物纤维',
    ecoFriendly: true
  }
];

export const getRegistrationList = (): Promise<Registration[]> => {
  return Promise.resolve(mockRegistrations);
};

export const getUrnTypes = (): Promise<UrnType[]> => {
  return Promise.resolve(mockUrnTypes);
};

export const submitRegistration = (data: Partial<Registration>): Promise<Registration> => {
  const newReg: Registration = {
    id: 'reg' + Date.now(),
    batchId: data.batchId || '',
    batchName: data.batchName || '',
    deceasedName: data.deceasedName || '',
    deceasedGender: data.deceasedGender || '男',
    deceasedAge: data.deceasedAge || 0,
    relation: data.relation || '',
    applicantName: data.applicantName || '',
    applicantPhone: data.applicantPhone || '',
    applicantIdCard: data.applicantIdCard || '',
    address: data.address || '',
    urnType: data.urnType || 'urn001',
    familyCount: data.familyCount || 1,
    status: 'pending',
    createTime: new Date().toISOString()
  };
  return Promise.resolve(newReg);
};
