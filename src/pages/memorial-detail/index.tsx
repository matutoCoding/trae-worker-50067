import React, { useState, useEffect } from 'react';
import { View, Text, Image, ScrollView } from '@tarojs/components';
import Taro from '@tarojs/taro';
import styles from './index.module.scss';
import { getMemorialById } from '@/store';
import { MemorialRecord } from '@/types';
import { formatDate, showLoading, hideLoading } from '@/utils';

const MemorialDetailPage: React.FC = () => {
  const [record, setRecord] = useState<MemorialRecord | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      showLoading('加载中...');
      const pages = Taro.getCurrentPages();
      const currentPage = pages[pages.length - 1];
      const id = (currentPage as any).options?.id || '';
      
      if (!id) {
        Taro.showToast({ title: '参数错误', icon: 'none' });
        return;
      }

      const data = await getMemorialById(id);
      if (data) {
        setRecord(data);
      } else {
        Taro.showToast({ title: '未找到记录', icon: 'none' });
      }
    } catch (error) {
      console.error('[MemorialDetail] 加载数据失败:', error);
      Taro.showToast({ title: '加载失败', icon: 'none' });
    } finally {
      hideLoading();
      setLoading(false);
    }
  };

  if (loading || !record) {
    return (
      <View className={styles.page}>
        <View style={{ padding: '80rpx 0', textAlign: 'center' }}>
          <Text style={{ fontSize: '48rpx' }}>📭</Text>
          <Text style={{ fontSize: '28rpx', color: '#86909C', marginTop: '16rpx', display: 'block' }}>
            {loading ? '加载中...' : '未找到纪念记录'}
          </Text>
        </View>
      </View>
    );
  }

  return (
    <ScrollView scrollY className={styles.page}>
      <View className={styles.header}>
        <View className={styles.avatar}>
          <Image className={styles.img} src={record.photoUrl} mode="aspectFill" />
        </View>
        <Text className={styles.name}>{record.deceasedName}</Text>
        {record.relation && record.applicantName && (
          <Text className={styles.relation}>
            {record.applicantName}（{record.relation}）
          </Text>
        )}
      </View>

      <View className={styles.certificateBanner}>
        <View className={styles.certificateIcon}>🏆</View>
        <View className={styles.certificateInfo}>
          <Text className={styles.certificateLabel}>电子纪念证书</Text>
          <Text className={styles.certificateNo}>{record.certificateNo}</Text>
        </View>
      </View>

      <View className={styles.section}>
        <View className={styles.sectionTitle}>
          <Text className={styles.icon}>📋</Text>
          逝者信息
        </View>
        <View className={styles.infoCard}>
          <View className={styles.infoRow}>
            <Text className={styles.label}>姓名</Text>
            <Text className={styles.value}>{record.deceasedName}</Text>
          </View>
          <View className={styles.infoRow}>
            <Text className={styles.label}>碑文</Text>
            <Text className={styles.value}>{record.epitaph}</Text>
          </View>
        </View>
      </View>

      <View className={styles.section}>
        <View className={styles.sectionTitle}>
          <Text className={styles.icon}>🌊</Text>
          海葬信息
        </View>
        <View className={styles.infoCard}>
          <View className={styles.infoRow}>
            <Text className={styles.label}>海葬日期</Text>
            <Text className={styles.value}>{formatDate(record.ceremonyDate, 'YYYY年MM月DD日')}</Text>
          </View>
          <View className={styles.infoRow}>
            <Text className={styles.label}>海葬海域</Text>
            <Text className={styles.value}>{record.seaArea}</Text>
          </View>
        </View>
      </View>

      <View className={styles.section}>
        <View className={styles.sectionTitle}>
          <Text className={styles.icon}>📍</Text>
          海葬坐标
        </View>
        <View className={styles.coordinateCard}>
          <View className={styles.coordinateItem}>
            <Text className={styles.coordinateLabel}>东经</Text>
            <Text className={styles.coordinateValue}>
              {record.coordinate.longitude.toFixed(4)}°
            </Text>
          </View>
          <View className={styles.coordinateDivider} />
          <View className={styles.coordinateItem}>
            <Text className={styles.coordinateLabel}>北纬</Text>
            <Text className={styles.coordinateValue}>
              {record.coordinate.latitude.toFixed(4)}°
            </Text>
          </View>
        </View>
        <View className={styles.mapPlaceholder}>
          <Text style={{ fontSize: '64rpx' }}>🗺️</Text>
          <Text style={{ fontSize: '26rpx', color: '#86909C', marginTop: '16rpx', display: 'block' }}>
            {record.seaArea}
          </Text>
          <Text style={{ fontSize: '24rpx', color: '#86909C', marginTop: '8rpx', display: 'block' }}>
            东经 {record.coordinate.longitude.toFixed(4)}° 北纬 {record.coordinate.latitude.toFixed(4)}°
          </Text>
        </View>
      </View>

      <View className={styles.footerTip}>
        <Text style={{ fontSize: '24rpx', color: '#86909C' }}>
          💡 长按可保存证书图片
        </Text>
      </View>
    </ScrollView>
  );
};

export default MemorialDetailPage;
