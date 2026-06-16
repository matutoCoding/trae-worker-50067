import React from 'react';
import { View, Text } from '@tarojs/components';
import classnames from 'classnames';
import { getStatusText } from '@/utils';
import styles from './index.module.scss';

interface StatusTagProps {
  status: string;
  type?: 'default' | 'primary' | 'success' | 'warning' | 'error';
  text?: string;
  size?: 'sm' | 'md';
}

const StatusTag: React.FC<StatusTagProps> = ({ status, type = 'default', text, size = 'sm' }) => {
  const displayText = text || getStatusText(status);
  
  const getTypeClass = () => {
    if (type !== 'default') return styles[type];
    switch (status) {
      case 'pending':
      case 'upcoming':
        return styles.warning;
      case 'approved':
      case 'ongoing':
      case 'available':
      case 'completed':
        return styles.success;
      case 'rejected':
      case 'maintenance':
        return styles.error;
      case 'sailing':
        return styles.primary;
      default:
        return styles.default;
    }
  };

  return (
    <View className={classnames(styles.tag, styles[size], getTypeClass())}>
      <Text className={styles.text}>{displayText}</Text>
    </View>
  );
};

export default StatusTag;
