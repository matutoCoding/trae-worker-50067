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
  const [showBoardingModal, setShowBoardingModal] = useState(false);
  const [selectedBatch, setSelectedBatch] = useState<Batch | null>(null);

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

  const handleBoardingList = (batch: Batch) => {
    setSelectedBatch(batch);
    setShowBoardingModal(true);
  };

  const closeBoardingModal = () => {
    setShowBoardingModal(false);
    setSelectedBatch(null);
  };

  const getProgress = (current: number, max: number) => {
    return Math.min((current / max) * 100, 100);
  };

  const renderBoardingModal = () => {
    if (!showBoardingModal || !selectedBatch) return null;

    const deceasedList = selectedBatch.boardingList.filter(p => p.type === 'deceased');
    const familyList = selectedBatch.boardingList.filter(p => p.type === 'family');

    return (
      <View className={styles.modalOverlay} onClick={closeBoardingModal}>
        <View className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
          <View className={styles.modalHeader}>
            <Text className={styles.modalTitle}>登船名单</Text>
            <View className={styles.modalClose} onClick={closeBoardingModal}>
              <Text style={{ fontSize: '32rpx', color: '#86909C' }}>✕</Text>
            </View>
          </View>
          
          <View className={styles.modalInfo}>
            <Text style={{ fontSize: '28rpx', fontWeight: 600, color: '#1D2129' }}>
              {selectedBatch.name}
            </Text>
            <Text style={{ fontSize: '24rpx', color: '#86909C', marginTop: '4rpx' }}>
              {formatDate(selectedBatch.date)} {selectedBatch.time} · {selectedBatch.vesselName}
            </Text>
          </View>

          <ScrollView scrollY className={styles.modalScroll}>
            {deceasedList.length > 0 && (
              <View className={styles.boardingSection}>
                <View className={styles.boardingSectionTitle}>
                  <Text className={styles.sectionIcon}>🕯️</Text>
                  <Text>逝者名单（{deceasedList.length}人）</Text>
                </View>
                {deceasedList.map(passenger => (
                  <View key={passenger.id} className={styles.boardingItem}>
                    <View className={styles.passengerInfo}>
                      <Text className={styles.passengerName}>{passenger.name}</Text>
                      <Text className={styles.passengerRelation}>{passenger.relation}</Text>
                    </View>
                    <View className={styles.passengerMeta}>
                      <Text className={styles.passengerId}>身份证：{passenger.idCard}</Text>
                    </View>
                  </View>
                ))}
              </View>
            )}

            {familyList.length > 0 && (
              <View className={styles.boardingSection}>
                <View className={styles.boardingSectionTitle}>
                  <Text className={styles.sectionIcon}>👥</Text>
                  <Text>随行家属（{familyList.length}人）</Text>
                </View>
                {familyList.map(passenger => (
                  <View key={passenger.id} className={styles.boardingItem}>
                    <View className={styles.passengerInfo}>
                      <Text className={styles.passengerName}>{passenger.name}</Text>
                      <Text className={styles.passengerRelation}>{passenger.relation}</Text>
                    </View>
                    <View className={styles.passengerMeta}>
                      <Text className={styles.passengerId}>身份证：{passenger.idCard}</Text>
                      {passenger.phone && (
                        <Text className={styles.passengerPhone}>电话：{passenger.phone}</Text>
                      )}
                    </View>
                  </View>
                ))}
              </View>
            )}

            {selectedBatch.boardingList.length === 0 && (
              <View style={{ padding: '80rpx 0', textAlign: 'center' }}>
                <Text style={{ fontSize: '48rpx' }}>📭</Text>
                <Text style={{ fontSize: '28rpx', color: '#86909C', marginTop: '16rpx', display: 'block' }}>
                  暂无登船人员
                </Text>
              </View>
            )}
          </ScrollView>

          <View className={styles.modalFooter}>
            <Text style={{ fontSize: '24rpx', color: '#86909C' }}>
              共 {selectedBatch.boardingList.length} 人
            </Text>
          </View>
        </View>
      </View>
    );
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
                <View style={{ display: 'flex', gap: '16rpx' }}>
                  <View 
                    className={styles.boardingBtn} 
                    onClick={() => handleBoardingList(batch)}
                  >
                    登船名单
                  </View>
                  <View className={styles.detailBtn} onClick={() => handleDetail(batch.id)}>
                    查看详情
                  </View>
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

      {renderBoardingModal()}
    </View>
  );
};

export default SchedulePage;
