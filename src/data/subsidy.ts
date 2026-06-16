import { SubsidyApplication, ReceptionService, Feedback } from '@/types';

export const mockSubsidyApplications: SubsidyApplication[] = [
  {
    id: 'sub001',
    applicantName: '张伟',
    applicantPhone: '13800138001',
    idCard: '310101197001011234',
    bankName: '中国工商银行',
    bankAccount: '6222021234567890123',
    deceasedName: '张明华',
    relation: '父子',
    registrationId: 'reg001',
    status: 'approved',
    amount: 2000,
    createTime: '2024-01-20 14:30:00',
    approveTime: '2024-01-25 10:00:00'
  },
  {
    id: 'sub002',
    applicantName: '李芳',
    applicantPhone: '13900139002',
    idCard: '310102197502022345',
    bankName: '中国建设银行',
    bankAccount: '6227001234567890456',
    deceasedName: '李淑芬',
    relation: '母女',
    registrationId: 'reg002',
    status: 'pending',
    amount: 2000,
    createTime: '2024-02-15 09:20:00'
  }
];

export const mockReceptionServices: ReceptionService[] = [
  {
    id: 'rs001',
    type: 'transportation',
    name: '专车接送',
    description: '提供上门接送服务，舒适便捷',
    price: 300,
    icon: 'car'
  },
  {
    id: 'rs002',
    type: 'flower',
    name: '鲜花花束',
    description: '精美鲜花花束，用于撒海仪式',
    price: 180,
    icon: 'flower'
  },
  {
    id: 'rs003',
    type: 'photography',
    name: '仪式摄影',
    description: '专业摄影师全程跟拍，记录珍贵瞬间',
    price: 500,
    icon: 'camera'
  },
  {
    id: 'rs004',
    type: 'catering',
    name: '餐饮服务',
    description: '提供仪式后简餐服务',
    price: 80,
    icon: 'food'
  }
];

export const mockFeedbacks: Feedback[] = [
  {
    id: 'fb001',
    registrationId: 'reg003',
    rating: 5,
    content: '服务非常专业周到，仪式庄重肃穆，工作人员态度很好',
    suggestion: '希望能增加更多的纪念服务项目',
    createTime: '2024-01-22 16:30:00'
  }
];

export const getSubsidyList = (): Promise<SubsidyApplication[]> => {
  return Promise.resolve(mockSubsidyApplications);
};

export const submitSubsidy = (data: Partial<SubsidyApplication>): Promise<SubsidyApplication> => {
  const newSubsidy: SubsidyApplication = {
    id: 'sub' + Date.now(),
    applicantName: data.applicantName || '',
    applicantPhone: data.applicantPhone || '',
    idCard: data.idCard || '',
    bankName: data.bankName || '',
    bankAccount: data.bankAccount || '',
    deceasedName: data.deceasedName || '',
    relation: data.relation || '',
    registrationId: data.registrationId || '',
    status: 'pending',
    amount: 2000,
    createTime: new Date().toISOString()
  };
  return Promise.resolve(newSubsidy);
};

export const getReceptionServices = (): Promise<ReceptionService[]> => {
  return Promise.resolve(mockReceptionServices);
};

export const submitFeedback = (data: Partial<Feedback>): Promise<Feedback> => {
  const newFeedback: Feedback = {
    id: 'fb' + Date.now(),
    registrationId: data.registrationId || '',
    rating: data.rating || 5,
    content: data.content || '',
    suggestion: data.suggestion || '',
    createTime: new Date().toISOString()
  };
  return Promise.resolve(newFeedback);
};
