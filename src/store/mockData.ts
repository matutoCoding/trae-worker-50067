import { Registration, SubsidyApplication, Feedback, MemorialRecord } from '@/types';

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

export const mockFeedbacks: Feedback[] = [
  {
    id: 'fb001',
    registrationId: 'reg003',
    deceasedName: '王建国',
    batchName: '2024年春季第1批次',
    rating: 5,
    content: '服务非常专业周到，仪式庄重肃穆，工作人员态度很好',
    suggestion: '希望能增加更多的纪念服务项目',
    createTime: '2024-01-22 16:30:00'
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
    epitaph: '一生勤劳善良，永远活在我们心中',
    relation: '父子',
    applicantName: '张伟'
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
    epitaph: '音容宛在，永别难忘',
    relation: '父女',
    applicantName: '王丽'
  }
];
