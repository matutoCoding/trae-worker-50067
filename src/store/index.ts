import Taro from '@tarojs/taro';
import { Registration, SubsidyApplication, Feedback, MemorialRecord } from '@/types';
import { mockRegistrations, mockSubsidyApplications, mockFeedbacks, mockMemorialRecords } from './mockData';

const STORAGE_KEYS = {
  REGISTRATIONS: 'sea_burial_registrations',
  SUBSIDIES: 'sea_burial_subsidies',
  FEEDBACKS: 'sea_burial_feedbacks',
  MEMORIALS: 'sea_burial_memorials'
};

const initStorage = () => {
  try {
    const registrations = Taro.getStorageSync(STORAGE_KEYS.REGISTRATIONS);
    if (!registrations) {
      Taro.setStorageSync(STORAGE_KEYS.REGISTRATIONS, mockRegistrations);
    }
    
    const subsidies = Taro.getStorageSync(STORAGE_KEYS.SUBSIDIES);
    if (!subsidies) {
      Taro.setStorageSync(STORAGE_KEYS.SUBSIDIES, mockSubsidyApplications);
    }
    
    const feedbacks = Taro.getStorageSync(STORAGE_KEYS.FEEDBACKS);
    if (!feedbacks) {
      Taro.setStorageSync(STORAGE_KEYS.FEEDBACKS, mockFeedbacks);
    }
    
    const memorials = Taro.getStorageSync(STORAGE_KEYS.MEMORIALS);
    if (!memorials) {
      Taro.setStorageSync(STORAGE_KEYS.MEMORIALS, mockMemorialRecords);
    }
  } catch (error) {
    console.error('[Store] 初始化存储失败:', error);
  }
};

initStorage();

export const getRegistrations = (): Promise<Registration[]> => {
  try {
    const data = Taro.getStorageSync(STORAGE_KEYS.REGISTRATIONS);
    return Promise.resolve(data || []);
  } catch (error) {
    console.error('[Store] 读取报名记录失败:', error);
    return Promise.resolve([]);
  }
};

export const addRegistration = (data: Registration): Promise<Registration> => {
  try {
    const list = Taro.getStorageSync(STORAGE_KEYS.REGISTRATIONS) || [];
    const newList = [data, ...list];
    Taro.setStorageSync(STORAGE_KEYS.REGISTRATIONS, newList);
    return Promise.resolve(data);
  } catch (error) {
    console.error('[Store] 添加报名记录失败:', error);
    return Promise.reject(error);
  }
};

export const getSubsidies = (): Promise<SubsidyApplication[]> => {
  try {
    const data = Taro.getStorageSync(STORAGE_KEYS.SUBSIDIES);
    return Promise.resolve(data || []);
  } catch (error) {
    console.error('[Store] 读取补贴记录失败:', error);
    return Promise.resolve([]);
  }
};

export const addSubsidy = (data: SubsidyApplication): Promise<SubsidyApplication> => {
  try {
    const list = Taro.getStorageSync(STORAGE_KEYS.SUBSIDIES) || [];
    const newList = [data, ...list];
    Taro.setStorageSync(STORAGE_KEYS.SUBSIDIES, newList);
    return Promise.resolve(data);
  } catch (error) {
    console.error('[Store] 添加补贴记录失败:', error);
    return Promise.reject(error);
  }
};

export const getFeedbacks = (): Promise<Feedback[]> => {
  try {
    const data = Taro.getStorageSync(STORAGE_KEYS.FEEDBACKS);
    return Promise.resolve(data || []);
  } catch (error) {
    console.error('[Store] 读取评价记录失败:', error);
    return Promise.resolve([]);
  }
};

export const addFeedback = (data: Feedback): Promise<Feedback> => {
  try {
    const list = Taro.getStorageSync(STORAGE_KEYS.FEEDBACKS) || [];
    const newList = [data, ...list];
    Taro.setStorageSync(STORAGE_KEYS.FEEDBACKS, newList);
    return Promise.resolve(data);
  } catch (error) {
    console.error('[Store] 添加评价记录失败:', error);
    return Promise.reject(error);
  }
};

export const getMemorials = (): Promise<MemorialRecord[]> => {
  try {
    const data = Taro.getStorageSync(STORAGE_KEYS.MEMORIALS);
    return Promise.resolve(data || []);
  } catch (error) {
    console.error('[Store] 读取纪念记录失败:', error);
    return Promise.resolve([]);
  }
};

export const getMemorialById = (id: string): Promise<MemorialRecord | undefined> => {
  try {
    const list = Taro.getStorageSync(STORAGE_KEYS.MEMORIALS) || [];
    return Promise.resolve(list.find((m: MemorialRecord) => m.id === id));
  } catch (error) {
    console.error('[Store] 读取纪念详情失败:', error);
    return Promise.resolve(undefined);
  }
};

export const addMemorial = (data: MemorialRecord): Promise<MemorialRecord> => {
  try {
    const list = Taro.getStorageSync(STORAGE_KEYS.MEMORIALS) || [];
    const newList = [data, ...list];
    Taro.setStorageSync(STORAGE_KEYS.MEMORIALS, newList);
    return Promise.resolve(data);
  } catch (error) {
    console.error('[Store] 添加纪念记录失败:', error);
    return Promise.reject(error);
  }
};
