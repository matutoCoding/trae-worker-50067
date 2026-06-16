import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView } from '@tarojs/components';
import Taro from '@tarojs/taro';
import styles from './index.module.scss';
import { navigateTo } from '@/utils';
import { getRegistrationList } from '@/data/registration';
import { getSubsidyList } from '@/data/subsidy';
import { Registration, SubsidyApplication } from '@/types';

const MinePage: React.FC = () => {
  const [registrations, setRegistrations] = useState<Registration[]>([]);
  const [subsidies, setSubsidies] = useState<SubsidyApplication[]>([]);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [regData, subData] = await Promise.all([
        getRegistrationList(),
        getSubsidyList()
      ]);
      setRegistrations(regData);
      setSubsidies(subData);
    } catch (error) {
      console.error('[Mine] 加载数据失败:', error);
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

  const myServices = [
    { icon: '📝', title: '我的报名', path: '/pages/registration/index', badge: registrations.length },
    { icon: '💰', title: '补贴申领', path: '/pages/subsidy/index', badge: subsidies.filter(s => s.status === 'pending').length },
    { icon: '💬', title: '服务回访', path: '/pages/feedback/index', badge: 0 },
    { icon: '🏆', title: '纪念证书', path: '/pages/memorial/index', badge: 0 }
  ];

  const otherServices = [
    { icon: '🤝', title: '家属接待', path: '/pages/reception/index' },
    { icon: '🚢', title: '船只信息', path: '/pages/vessel/index' },
    { icon: '📞', title: '联系客服', path: '' },
    { icon: '⚙️', title: '设置', path: '' }
  ];

  const handleMenuClick = (item: { icon: string; title: string; path: string; badge?: number }) => {
    if (item.path) {
      if (item.path.includes('/pages/memorial/index')) {
        Taro.switchTab({ url: item.path });
      } else {
        navigateTo(item.path);
      }
    } else {
      Taro.showToast({ title: '功能开发中', icon: 'none' });
    }
  };

  const pendingCount = registrations.filter(r => r.status === 'pending').length;
  const completedCount = registrations.filter(r => r.status === 'completed').length;

  return (
    <ScrollView scrollY className={styles.page}>
      <View className={styles.userHeader}>
        <View className={styles.avatar}>👤</View>
        <View className={styles.userInfo}>
          <Text className={styles.name}>张先生</Text>
          <Text className={styles.phone}>138****8001</Text>
        </View>
      </View>

      <View className={styles.statsRow}>
        <View className={styles.statItem}>
          <Text className={styles.num}>{registrations.length}</Text>
          <Text className={styles.label}>全部报名</Text>
        </View>
        <View className={styles.statItem}>
          <Text className={styles.num}>{pendingCount}</Text>
          <Text className={styles.label}>待审核</Text>
        </View>
        <View className={styles.statItem}>
          <Text className={styles.num}>{completedCount}</Text>
          <Text className={styles.label}>已完成</Text>
        </View>
      </View>

      <View className={`${styles.section} ${styles.bgWhite}`}>
        <View className={styles.sectionTitle}>我的服务</View>
        <View className={styles.menuList}>
          {myServices.map(item => (
            <View
              key={item.title}
              className={styles.menuItem}
              onClick={() => handleMenuClick(item)}
            >
              <Text className={styles.icon}>{item.icon}</Text>
              <Text className={styles.text}>{item.title}</Text>
              {item.badge && item.badge > 0 && (
                <Text className={styles.badge}>{item.badge}</Text>
              )}
              <Text className={styles.arrow}>›</Text>
            </View>
          ))}
        </View>
      </View>

      <View className={`${styles.section} ${styles.bgWhite}`}>
        <View className={styles.sectionTitle}>更多服务</View>
        <View className={styles.menuList}>
          {otherServices.map(item => (
            <View
              key={item.title}
              className={styles.menuItem}
              onClick={() => handleMenuClick(item)}
            >
              <Text className={styles.icon}>{item.icon}</Text>
              <Text className={styles.text}>{item.title}</Text>
              <Text className={styles.arrow}>›</Text>
            </View>
          ))}
        </View>
      </View>

      <View className={styles.logoutBtn} onClick={() => {
        Taro.showModal({
          title: '提示',
          content: '确定要退出登录吗？',
          success: (res) => {
            if (res.confirm) {
              Taro.showToast({ title: '已退出登录', icon: 'none' });
            }
          }
        });
      }}>
        退出登录
      </View>
    </ScrollView>
  );
};

export default MinePage;
