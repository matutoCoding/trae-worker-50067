import React from 'react';
import { View, Text } from '@tarojs/components';
import styles from './index.module.scss';

interface ServiceCardProps {
  icon: string;
  title: string;
  desc?: string;
  onClick?: () => void;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ icon, title, desc, onClick }) => {
  const iconEmoji: Record<string, string> = {
    'register': '📝',
    'schedule': '📅',
    'vessel': '🚢',
    'ceremony': '🙏',
    'reception': '🤝',
    'memorial': '🕯️',
    'subsidy': '💰',
    'feedback': '💬',
    'certificate': '🏆',
    'anniversary': '🌸',
    'coordinate': '📍',
    'urn': '📦'
  };

  return (
    <View className={styles.card} onClick={onClick}>
      <View className={styles.iconWrap}>
        <Text className={styles.icon}>{iconEmoji[icon] || '📋'}</Text>
      </View>
      <Text className={styles.title}>{title}</Text>
      {desc && <Text className={styles.desc}>{desc}</Text>}
    </View>
  );
};

export default ServiceCard;
