import React, { useState, useEffect } from 'react';
import { View, Text, Image, ScrollView } from '@tarojs/components';
import Taro from '@tarojs/taro';
import styles from './index.module.scss';
import ServiceCard from '@/components/ServiceCard';
import SectionTitle from '@/components/SectionTitle';
import StatusTag from '@/components/StatusTag';
import { getBatchList } from '@/data/schedule';
import { Batch } from '@/types';
import { navigateTo, formatDate } from '@/utils';

const IndexPage: React.FC = () => {
  const [batches, setBatches] = useState<Batch[]>([]);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const batchData = await getBatchList('upcoming');
      setBatches(batchData);
    } catch (error) {
      console.error('[Index] 加载数据失败:', error);
    }
  };

  const onPullDownRefresh = () => {
    loadData().then(() => {
      Taro.stopPullDownRefresh();
    });
  };

  useEffect(() => {
    Taro.eventCenter.on('onPullDownRefresh', onPullDownRefresh);
    return () => {
      Taro.eventCenter.off('onPullDownRefresh', onPullDownRefresh);
    };
  }, []);

  const quickEntries = [
    { icon: 'register', title: '海葬报名', path: '/pages/registration/index' },
    { icon: 'schedule', title: '批次安排', path: '/pages/schedule/index' },
    { icon: 'vessel', title: '船只调度', path: '/pages/vessel/index' },
    { icon: 'ceremony', title: '仪式流程', path: '/pages/ceremony/index' },
    { icon: 'reception', title: '家属接待', path: '/pages/reception/index' },
    { icon: 'memorial', title: '纪念服务', path: '/pages/memorial/index' },
    { icon: 'subsidy', title: '补贴申领', path: '/pages/subsidy/index' },
    { icon: 'feedback', title: '服务回访', path: '/pages/feedback/index' }
  ];

  const handleEntryClick = (path: string) => {
    if (path.includes('/pages/schedule/index') || 
        path.includes('/pages/memorial/index')) {
      Taro.switchTab({ url: path });
    } else {
      navigateTo(path);
    }
  };

  const handleBatchClick = (id: string) => {
    navigateTo(`/pages/schedule/index?id=${id}`);
  };

  return (
    <ScrollView scrollY className={styles.page}>
      <View className={styles.header}>
        <Text className={styles.title}>海葬服务中心</Text>
        <Text className={styles.subtitle}>让生命回归自然，让思念永驻心间</Text>
      </View>

      <View className={styles.notice}>
        <Text className={styles.icon}>📢</Text>
        <Text className={styles.text}>2024年春季海葬批次已开放预约，名额有限请尽快报名</Text>
      </View>

      <View className={`${styles.section} ${styles.bgWhite}`}>
        <SectionTitle title="服务大厅" desc="便捷服务 专业服务" />
        <View className={styles.quickEntry}>
          {quickEntries.map(item => (
            <ServiceCard
              key={item.icon}
              icon={item.icon}
              title={item.title}
              onClick={() => handleEntryClick(item.path)}
            />
          ))}
        </View>
      </View>

      <View className={`${styles.section} ${styles.bgWhite}`}>
        <SectionTitle title="近期批次" extra={<Text style={{ fontSize: '24rpx', color: '#1E88E5' }}>查看全部</Text>} />
        {batches.slice(0, 3).map(batch => (
          <View key={batch.id} className={styles.batchCard} onClick={() => handleBatchClick(batch.id)}>
            <View className={styles.date}>
              <Text className={styles.day}>{formatDate(batch.date, 'DD')}</Text>
              <Text className={styles.month}>{formatDate(batch.date, 'MM月')}</Text>
            </View>
            <View className={styles.info}>
              <Text className={styles.name}>{batch.name}</Text>
              <Text className={styles.meta}>{batch.time} · {batch.vesselName}</Text>
            </View>
            <View className={styles.right}>
              <StatusTag status={batch.status} size="sm" />
              <Text className={styles.count}>{batch.currentCount}/{batch.maxCapacity}人</Text>
            </View>
          </View>
        ))}
        <View className={styles.applyBtn} onClick={() => navigateTo('/pages/registration/index')}>
          立即报名
        </View>
      </View>

      <View className={`${styles.section} ${styles.bgWhite}`}>
        <SectionTitle title="服务介绍" />
        <View className={styles.banner}>
          <Image
            className={styles.bannerImg}
            src="https://picsum.photos/id/1015/750/400"
            mode="aspectFill"
          />
          <View className={styles.bannerOverlay}>
            <Text className={styles.title}>文明海葬 绿色殡葬</Text>
            <Text className={styles.desc}>回归自然，生生不息</Text>
          </View>
        </View>
        <Text style={{ fontSize: '26rpx', color: '#4E5969', lineHeight: '1.6' }}>
          海葬是将骨灰撒入大海的一种葬法，是殡葬改革的重要举措。我们提供专业、规范、文明的海葬服务，
          让逝者魂归自然，让家属寄托哀思。
        </Text>
      </View>
    </ScrollView>
  );
};

export default IndexPage;
