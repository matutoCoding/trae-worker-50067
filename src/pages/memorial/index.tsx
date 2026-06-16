import React, { useState, useEffect } from 'react';
import { View, Text, Image, ScrollView } from '@tarojs/components';
import Taro from '@tarojs/taro';
import styles from './index.module.scss';
import SectionTitle from '@/components/SectionTitle';
import { getAnniversaryCeremonies } from '@/data/memorial';
import { getMemorials } from '@/store';
import { MemorialRecord, AnniversaryCeremony } from '@/types';
import { navigateTo, formatDate } from '@/utils';

const MemorialPage: React.FC = () => {
  const [records, setRecords] = useState<MemorialRecord[]>([]);
  const [ceremonies, setCeremonies] = useState<AnniversaryCeremony[]>([]);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [recordData, ceremonyData] = await Promise.all([
        getMemorials(),
        getAnniversaryCeremonies()
      ]);
      setRecords(recordData);
      setCeremonies(ceremonyData);
    } catch (error) {
      console.error('[Memorial] 加载数据失败:', error);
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

  useEffect(() => {
    const handler = () => {
      loadData();
    };
    Taro.eventCenter.on('onShow', handler);
    return () => {
      Taro.eventCenter.off('onShow', handler);
    };
  }, []);

  const quickServices = [
    { icon: '🏆', title: '电子证书', action: 'certificate' },
    { icon: '📍', title: '海葬坐标', action: 'coordinate' },
    { icon: '🌸', title: '周年共祭', action: 'anniversary' }
  ];

  const handleQuickService = (action: string) => {
    switch (action) {
      case 'certificate':
      case 'coordinate':
        if (records.length > 0) {
          navigateTo(`/pages/memorial-detail/index?id=${records[0].id}`);
        } else {
          Taro.showToast({ title: '暂无纪念记录', icon: 'none' });
        }
        break;
      case 'anniversary':
        break;
      default:
        break;
    }
  };

  const handleRecordClick = (id: string) => {
    navigateTo(`/pages/memorial-detail/index?id=${id}`);
  };

  const handleJoinCeremony = (id: string) => {
    Taro.showModal({
      title: '报名参加',
      content: '确定要报名参加这次共祭活动吗？',
      success: (res) => {
        if (res.confirm) {
          Taro.showToast({ title: '报名成功', icon: 'success' });
        }
      }
    });
  };

  return (
    <ScrollView scrollY className={styles.page}>
      <View className={styles.headerBanner}>
        <Text className={styles.title}>纪念服务</Text>
        <Text className={styles.subtitle}>永恒的思念，永远的纪念</Text>
        <Text className={styles.decoration}>🕯️</Text>
      </View>

      <View className={styles.section}>
        <View className={styles.quickServices}>
          {quickServices.map(service => (
            <View
              key={service.action}
              className={styles.serviceCard}
              onClick={() => handleQuickService(service.action)}
            >
              <Text className={styles.icon}>{service.icon}</Text>
              <Text className={styles.title}>{service.title}</Text>
            </View>
          ))}
        </View>
      </View>

      <View className={`${styles.section} ${styles.bgWhite}`}>
        <SectionTitle title="我的纪念" extra={<Text style={{ fontSize: '24rpx', color: '#1E88E5' }}>全部</Text>} />
        {records.length > 0 ? (
          <View className={styles.memorialList}>
            {records.map(record => (
              <View
                key={record.id}
                className={styles.item}
                onClick={() => handleRecordClick(record.id)}
              >
                <View className={styles.avatar}>
                  <Image className={styles.img} src={record.photoUrl} mode="aspectFill" />
                </View>
                <View className={styles.info}>
                  <Text className={styles.name}>{record.deceasedName}</Text>
                  <Text className={styles.date}>{formatDate(record.ceremonyDate)} 海葬</Text>
                  <Text className={styles.sea}>📍 {record.seaArea}</Text>
                </View>
                <View className={styles.right}>
                  <Text className={styles.certNo}>{record.certificateNo}</Text>
                </View>
              </View>
            ))}
          </View>
        ) : (
          <View className={styles.empty}>
            <Text className={styles.icon}>🕯️</Text>
            <Text className={styles.text}>暂无纪念记录</Text>
          </View>
        )}
      </View>

      <View className={styles.section}>
        <SectionTitle title="周年共祭" desc="集体追思，共同缅怀" />
        <View className={styles.anniversaryList}>
          {ceremonies.map(ceremony => (
            <View key={ceremony.id} className={styles.item}>
              <View className={styles.header}>
                <Text className={styles.name}>{ceremony.name}</Text>
                <Text className={styles.typeTag}>{ceremony.type}</Text>
              </View>
              <Text className={styles.desc}>{ceremony.description}</Text>
              <View className={styles.footer}>
                <Text className={styles.meta}>
                  📅 {formatDate(ceremony.date)} · {ceremony.location}
                </Text>
                <View
                  className={styles.joinBtn}
                  onClick={() => handleJoinCeremony(ceremony.id)}
                >
                  报名参加
                </View>
              </View>
              <Text style={{ fontSize: '22rpx', color: '#86909C', marginTop: '16rpx' }}>
                已报名 {ceremony.currentCount}/{ceremony.maxParticipants} 人
              </Text>
            </View>
          ))}
        </View>
      </View>
    </ScrollView>
  );
};

export default MemorialPage;
