import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView } from '@tarojs/components';
import Taro from '@tarojs/taro';
import styles from './index.module.scss';
import StatusTag from '@/components/StatusTag';
import { getVesselList } from '@/data/vessel';
import { getBatchList } from '@/data/schedule';
import { Vessel, Batch } from '@/types';
import { formatDate } from '@/utils';

const VesselPage: React.FC = () => {
  const [vessels, setVessels] = useState<Vessel[]>([]);
  const [batches, setBatches] = useState<Batch[]>([]);
  const [selectedVessel, setSelectedVessel] = useState<string | null>(null);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [vesselData, batchData] = await Promise.all([
        getVesselList(),
        getBatchList()
      ]);
      setVessels(vesselData);
      setBatches(batchData);
      if (vesselData.length > 0) {
        setSelectedVessel(vesselData[0].id);
      }
    } catch (error) {
      console.error('[Vessel] 加载数据失败:', error);
    }
  };

  const availableCount = vessels.filter(v => v.status === 'available').length;
  const sailingCount = vessels.filter(v => v.status === 'sailing').length;
  const maintenanceCount = vessels.filter(v => v.status === 'maintenance').length;

  const vesselBatches = batches.filter(b => {
    const vessel = vessels.find(v => v.id === selectedVessel);
    return vessel && b.vesselName === vessel.name;
  });

  const handleVesselSelect = (id: string) => {
    setSelectedVessel(id);
  };

  const handleViewDetail = (vessel: Vessel) => {
    Taro.showModal({
      title: vessel.name,
      content: `船型：${vessel.type}\n载客量：${vessel.capacity}人\n船长：${vessel.length}米\n船员：${vessel.crewCount}人\n状态：${vessel.status === 'available' ? '可用' : vessel.status === 'sailing' ? '航行中' : '维护中'}`,
      showCancel: false
    });
  };

  return (
    <View className={styles.page}>
      <View className={styles.statsBar}>
        <View className={styles.statItem}>
          <Text className={styles.num}>{vessels.length}</Text>
          <Text className={styles.label}>总船只</Text>
        </View>
        <View className={styles.statItem}>
          <Text className={styles.num} style={{ color: '#00B42A' }}>{availableCount}</Text>
          <Text className={styles.label}>可用</Text>
        </View>
        <View className={styles.statItem}>
          <Text className={styles.num} style={{ color: '#1E88E5' }}>{sailingCount}</Text>
          <Text className={styles.label}>航行中</Text>
        </View>
        <View className={styles.statItem}>
          <Text className={styles.num} style={{ color: '#F53F3F' }}>{maintenanceCount}</Text>
          <Text className={styles.label}>维护中</Text>
        </View>
      </View>

      <ScrollView scrollY>
        <View className={`${styles.section} ${styles.bgWhite}`}>
          <View className={styles.sectionTitle}>
            <Text className={styles.icon}>🚢</Text>
            船只列表
          </View>
          <View className={styles.vesselList}>
            {vessels.map(vessel => (
              <View
                key={vessel.id}
                className={`${styles.vesselCard} ${selectedVessel === vessel.id ? styles.selected : ''}`}
                onClick={() => handleVesselSelect(vessel.id)}
              >
                <View className={styles.header}>
                  <Text className={styles.name}>{vessel.name}</Text>
                  <StatusTag status={vessel.status} size="md" />
                </View>
                <View className={styles.body}>
                  <View className={styles.infoItem}>
                    <Text className={styles.label}>船型</Text>
                    <Text className={styles.value}>{vessel.type}</Text>
                  </View>
                  <View className={styles.infoItem}>
                    <Text className={styles.label}>载客量</Text>
                    <Text className={styles.value}>{vessel.capacity}人</Text>
                  </View>
                  <View className={styles.infoItem}>
                    <Text className={styles.label}>船长</Text>
                    <Text className={styles.value}>{vessel.length}米</Text>
                  </View>
                  <View className={styles.infoItem}>
                    <Text className={styles.label}>船员</Text>
                    <Text className={styles.value}>{vessel.crewCount}人</Text>
                  </View>
                </View>
                <View className={styles.footer}>
                  <Text className={styles.crew}>
                    {vessel.nextMaintenance ? `下次维护：${vessel.nextMaintenance}` : ''}
                  </Text>
                  <View
                    className={styles.viewBtn}
                    onClick={(e) => {
                      e.stopPropagation();
                      handleViewDetail(vessel);
                    }}
                  >
                    查看详情
                  </View>
                </View>
              </View>
            ))}
          </View>
        </View>

        <View className={`${styles.section} ${styles.bgWhite}`}>
          <View className={styles.sectionTitle}>
            <Text className={styles.icon}>📅</Text>
            航次安排
          </View>
          <View className={styles.scheduleSection}>
            {vesselBatches.length > 0 ? (
              vesselBatches.slice(0, 5).map(batch => (
                <View key={batch.id} className={styles.scheduleItem}>
                  <View className={styles.date}>
                    <Text className={styles.day}>{formatDate(batch.date, 'DD')}</Text>
                    <Text className={styles.weekday}>{formatDate(batch.date, 'MM月')}</Text>
                  </View>
                  <View className={styles.info}>
                    <Text className={styles.batch}>{batch.name}</Text>
                    <Text className={styles.time}>
                      {batch.time} · {batch.seaArea}
                    </Text>
                  </View>
                  <StatusTag status={batch.status} size="sm" />
                </View>
              ))
            ) : (
              <View style={{ padding: '40rpx 0', textAlign: 'center' }}>
                <Text style={{ fontSize: '24rpx', color: '#86909C' }}>暂无航次安排</Text>
              </View>
            )}
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

export default VesselPage;
