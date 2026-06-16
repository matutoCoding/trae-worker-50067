import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView } from '@tarojs/components';
import Taro from '@tarojs/taro';
import styles from './index.module.scss';
import { getReceptionServices } from '@/data/subsidy';
import { ReceptionService } from '@/types';
import { formatCurrency, showToast } from '@/utils';
import classnames from 'classnames';

const ReceptionPage: React.FC = () => {
  const [services, setServices] = useState<ReceptionService[]>([]);
  const [selectedServices, setSelectedServices] = useState<string[]>([]);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const data = await getReceptionServices();
      setServices(data);
    } catch (error) {
      console.error('[Reception] 加载数据失败:', error);
    }
  };

  const handleServiceToggle = (id: string) => {
    setSelectedServices(prev => {
      if (prev.includes(id)) {
        return prev.filter(s => s !== id);
      }
      return [...prev, id];
    });
  };

  const totalPrice = services
    .filter(s => selectedServices.includes(s.id))
    .reduce((sum, s) => sum + s.price, 0);

  const handleContact = () => {
    Taro.makePhoneCall({
      phoneNumber: '4001234567',
      fail: () => {
        showToast('拨打失败，请稍后重试');
      }
    });
  };

  const handleSubmit = () => {
    if (selectedServices.length === 0) {
      showToast('请至少选择一项服务');
      return;
    }
    Taro.showModal({
      title: '确认预约',
      content: `您已选择${selectedServices.length}项服务，合计${formatCurrency(totalPrice)}，确认预约吗？`,
      success: (res) => {
        if (res.confirm) {
          showToast('预约成功', 'success');
        }
      }
    });
  };

  return (
    <View className={styles.page}>
      <View className={styles.banner}>
        <Text className={styles.title}>家属接待服务</Text>
        <Text className={styles.subtitle}>贴心服务 温暖相伴</Text>
        <Text className={styles.decoration}>🤝</Text>
      </View>

      <ScrollView scrollY>
        <View className={`${styles.section} ${styles.bgWhite}`}>
          <View className={styles.sectionTitle}>
            <Text className={styles.icon}>🛎️</Text>
            增值服务
          </View>
          <View className={styles.serviceGrid}>
            {services.map(service => (
              <View
                key={service.id}
                className={classnames(
                  styles.serviceCard,
                  selectedServices.includes(service.id) && styles.selected
                )}
                style={{
                  border: selectedServices.includes(service.id) ? '2rpx solid #1E88E5' : '2rpx solid transparent',
                  background: selectedServices.includes(service.id) ? 'rgba(30, 136, 229, 0.05)' : '#fff'
                }}
                onClick={() => handleServiceToggle(service.id)}
              >
                <Text className={styles.icon}>
                  {service.type === 'transportation' && '🚗'}
                  {service.type === 'flower' && '💐'}
                  {service.type === 'photography' && '📷'}
                  {service.type === 'catering' && '🍱'}
                </Text>
                <Text className={styles.name}>{service.name}</Text>
                <Text className={styles.desc}>{service.description}</Text>
                <Text className={classnames(styles.price, service.price === 0 && styles.free)}>
                  {service.price === 0 ? '免费' : formatCurrency(service.price)}
                </Text>
              </View>
            ))}
          </View>
        </View>

        <View className={`${styles.section} ${styles.bgWhite}`}>
          <View className={styles.sectionTitle}>
            <Text className={styles.icon}>📋</Text>
            服务须知
          </View>
          <View className={styles.infoSection}>
            <View className={styles.infoCard}>
              <View className={styles.title}>
                <Text className={styles.icon}>⏰</Text>
                服务时间
              </View>
              <Text className={styles.text}>
                服务时间为仪式当天，具体时间根据海葬批次确定。请提前预约，我们将安排专人对接。
              </Text>
            </View>
            <View className={styles.infoCard}>
              <View className={styles.title}>
                <Text className={styles.icon}>📍</Text>
                集合地点
              </View>
              <Text className={styles.text}>
                吴淞口国际邮轮港 - 海葬服务中心。请携带身份证原件，提前30分钟到达集合。
              </Text>
            </View>
            <View className={styles.infoCard}>
              <View className={styles.title}>
                <Text className={styles.icon}>☎️</Text>
                服务热线
              </View>
              <Text className={styles.text}>
                24小时服务热线：400-123-4567，如有任何疑问请随时联系我们。
              </Text>
            </View>
          </View>
        </View>
      </ScrollView>

      <View className={styles.bottomBar}>
        <View className={styles.total}>
          <Text className={styles.label}>已选 {selectedServices.length} 项</Text>
          <Text className={styles.price}>{formatCurrency(totalPrice)}</Text>
        </View>
        <View className={styles.contactBtn} onClick={handleContact}>
          电话咨询
        </View>
        <View className={styles.submitBtn} onClick={handleSubmit}>
          立即预约
        </View>
      </View>
    </View>
  );
};

export default ReceptionPage;
