import React from 'react';
import { View, Text } from '@tarojs/components';
import styles from './index.module.scss';

interface SectionTitleProps {
  title: string;
  desc?: string;
  extra?: React.ReactNode;
}

const SectionTitle: React.FC<SectionTitleProps> = ({ title, desc, extra }) => {
  return (
    <View className={styles.sectionTitle}>
      <View className={styles.left}>
        <View className={styles.line} />
        <Text className={styles.title}>{title}</Text>
      </View>
      {desc && <Text className={styles.desc}>{desc}</Text>}
      {extra && <View className={styles.extra}>{extra}</View>}
    </View>
  );
};

export default SectionTitle;
