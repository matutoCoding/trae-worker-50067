import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView } from '@tarojs/components';
import Taro from '@tarojs/taro';
import styles from './index.module.scss';
import StatusTag from '@/components/StatusTag';
import { getBatchList } from '@/data/schedule';
import { Batch } from '@/types';
import { navigateTo, formatDate } from '@/utils';
import classnames from 'classnames';

const SchedulePage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>('upcoming');
  const [batches, setBatches] = useState<Batch[]>([]);
  const [loading, setLoading] = useState(false);

  const tabs = [
    { key: 'upcoming', label: '即将开始' },
    { key: 'ongoing', label: '进行中' },
    { key: 'completed', label: '已完成' }
  ];

  useEffect(() => {
    loadData();
  }, [activeTab]);

  const loadData = async () => {
    setLoading(true);
    try {
      const data = await getBatchList(activeTab);
      setBatches(data);
    } catch (error) {
      console.error('[Schedule] 加载批次数据失败:', error);
    } finally {
      setLoading(false);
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

  const handleDetail = (id: string) => {
    navigateTo(`/pages/vessel/index?batchId=${id}`);
  };

  const handleBoardingList = (id: string) => {
    Taro.showModal({
      title: '登船名单',
      content: `批次 ${id} 的登船名单功能开发中...`,
      showCancel: false
    });
  };

  const getProgress = (current: number, max: number) => {
    return Math.min((current / max) * 100, 100);
  };

  return (
    <View className={styles.page}>
      <View className={styles.tabs}>
        {tabs.map(tab => (
          <View
            key={tab.key}
            className={classnames(styles.tabItem, activeTab === tab.key && styles.active)}
            onClick={() => setActiveTab(tab.key)}
          >
            {tab.label}
          </View>
        ))}
      </View>

      <ScrollView scrollY className={styles.list}>
        {batches.length > 0 ? (
          batches.map(batch => (
            <View key={batch.id} className={styles.batchCard}>
              <View className={styles.cardHeader}>
                <View className={styles.batchInfo}>
                  <Text className={styles.name}>{batch.name}</Text>
                  <View className={styles.date}>
                    <Text className={styles.icon}>📅</Text>
                    <Text>{formatDate(batch.date)} {batch.time}</Text>
                  </View>
                </View>
                <StatusTag status={batch.status} size="md" />
              </View>

              <View className={styles.cardBody}>
                <View className={styles.infoRow}>
                  <Text className={styles.label}>出发港口</Text>
                  <Text className={styles.value}>{batch.departurePort}</Text>
                </View>
                <View className={styles.infoRow}>
                  <Text className={styles.label}>海葬海域</Text>
                  <Text className={styles.value}>{batch.seaArea}</Text>
                </View>
                <View className={styles.infoRow}>
                  <Text className={styles.label}>乘坐船只</Text>
                  <Text className={styles.value}>{batch.vesselName}</Text>
                </View>
              </View>

              <View className={styles.cardFooter}>
                <View className={styles.progress}>
                  <View className={styles.progressBar}>
                    <View
                      className={styles.fill}
                      style={{ width: `${getProgress(batch.currentCount, batch.maxCapacity)}%` }}
                    />
                  </View>
                  <Text className={styles.count}>
                    已报名 {batch.currentCount}/{batch.maxCapacity} 人
                  </Text>
                </View>
                <View className={styles.detailBtn} onClick={() => handleDetail(batch.id)}>
                  查看详情
                </View>
              </View>
            </View>
          ))
        ) : (
          <View className={styles.empty}>
            <Text className={styles.icon}>📭</Text>
            <Text className={styles.text}>暂无相关批次</Text>
          </View>
        )}
      </ScrollView>
    </View>
  );
};

export default SchedulePage;
