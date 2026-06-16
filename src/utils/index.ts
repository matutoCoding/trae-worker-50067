import Taro from '@tarojs/taro';

export const formatDate = (dateStr: string, format: string = 'YYYY-MM-DD'): string => {
  const date = new Date(dateStr);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  const hours = String(date.getHours()).padStart(2, '0');
  const minutes = String(date.getMinutes()).padStart(2, '0');
  
  return format
    .replace('YYYY', String(year))
    .replace('MM', month)
    .replace('DD', day)
    .replace('HH', hours)
    .replace('mm', minutes);
};

export const getStatusText = (status: string): string => {
  const statusMap: Record<string, string> = {
    pending: '待审核',
    approved: '已通过',
    rejected: '已拒绝',
    completed: '已完成',
    upcoming: '即将开始',
    ongoing: '进行中',
    available: '可用',
    sailing: '航行中',
    maintenance: '维护中'
  };
  return statusMap[status] || status;
};

export const getStatusColor = (status: string): string => {
  const colorMap: Record<string, string> = {
    pending: '#FF7D00',
    approved: '#00B42A',
    rejected: '#F53F3F',
    completed: '#1E88E5',
    upcoming: '#FF7D00',
    ongoing: '#00B42A',
    available: '#00B42A',
    sailing: '#1E88E5',
    maintenance: '#F53F3F'
  };
  return colorMap[status] || '#86909C';
};

export const showToast = (title: string, icon: 'success' | 'error' | 'none' = 'none'): void => {
  Taro.showToast({
    title,
    icon,
    duration: 2000
  });
};

export const showLoading = (title: string = '加载中...'): void => {
  Taro.showLoading({
    title,
    mask: true
  });
};

export const hideLoading = (): void => {
  Taro.hideLoading();
};

export const navigateTo = (url: string): void => {
  Taro.navigateTo({ url });
};

export const formatCurrency = (amount: number): string => {
  return `¥${amount.toFixed(2)}`;
};

export const generateId = (): string => {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
};
