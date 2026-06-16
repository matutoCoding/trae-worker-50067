import React, { useState, useEffect } from 'react';
import { View, Text, Input, Textarea, ScrollView } from '@tarojs/components';
import Taro from '@tarojs/taro';
import styles from './index.module.scss';
import { getRegistrations, getFeedbacks, addFeedback } from '@/store';
import { Registration, Feedback } from '@/types';
import { showToast, formatDate, generateId } from '@/utils';
import classnames from 'classnames';

const FeedbackPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>('submit');
  const [registrations, setRegistrations] = useState<Registration[]>([]);
  const [feedbacks, setFeedbacks] = useState<Feedback[]>([]);
  
  const [formData, setFormData] = useState({
    registrationId: '',
    deceasedName: '',
    batchName: '',
    rating: 5,
    content: '',
    suggestion: ''
  });

  const ratingLabels = ['非常差', '较差', '一般', '满意', '非常满意'];

  useEffect(() => {
    loadData();
  }, []);

  useEffect(() => {
    if (activeTab === 'history') {
      getFeedbacks().then(data => setFeedbacks(data));
    }
  }, [activeTab]);

  useEffect(() => {
    const onShow = () => {
      loadData();
    };
    Taro.eventCenter.on('onShow', onShow);
    return () => {
      Taro.eventCenter.off('onShow', onShow);
    };
  }, []);

  const loadData = async () => {
    try {
      const [regData, fbData] = await Promise.all([
        getRegistrations(),
        getFeedbacks()
      ]);
      setRegistrations(regData);
      setFeedbacks(fbData);
    } catch (error) {
      console.error('[Feedback] 加载数据失败:', error);
    }
  };

  const handleRating = (rating: number) => {
    setFormData(prev => ({
      ...prev,
      rating
    }));
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleRegistrationSelect = () => {
    const completedRegs = registrations.filter(r => r.status === 'completed');
    if (completedRegs.length === 0) {
      showToast('暂无已完成的报名记录');
      return;
    }
    const options = completedRegs.map(r => `${r.deceasedName} - ${r.batchName}`);
    Taro.showActionSheet({
      itemList: options,
      success: (res) => {
        const selected = completedRegs[res.tapIndex];
        setFormData(prev => ({
          ...prev,
          registrationId: selected.id,
          deceasedName: selected.deceasedName,
          batchName: selected.batchName
        }));
      }
    });
  };

  const handleSubmit = async () => {
    if (!formData.registrationId) {
      showToast('请选择海葬报名记录');
      return;
    }
    if (!formData.content) {
      showToast('请输入服务评价');
      return;
    }
    
    try {
      Taro.showLoading({ title: '提交中...', mask: true });
      const now = new Date();
      const createTime = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}:${String(now.getSeconds()).padStart(2, '0')}`;
      
      const newFeedback: Feedback = {
        id: generateId(),
        registrationId: formData.registrationId,
        deceasedName: formData.deceasedName,
        batchName: formData.batchName,
        rating: formData.rating,
        content: formData.content,
        suggestion: formData.suggestion,
        createTime
      };
      
      await addFeedback(newFeedback);
      Taro.hideLoading();
      showToast('提交成功，感谢您的反馈', 'success');
      console.log('[Feedback] 服务回访提交成功:', newFeedback.id);
      
      setTimeout(async () => {
        const updatedList = await getFeedbacks();
        setFeedbacks(updatedList);
        setActiveTab('history');
        setFormData({
          registrationId: '',
          deceasedName: '',
          batchName: '',
          rating: 5,
          content: '',
          suggestion: ''
        });
      }, 1000);
    } catch (error) {
      Taro.hideLoading();
      console.error('[Feedback] 提交失败:', error);
      showToast('提交失败，请重试');
    }
  };

  const renderStars = (count: number, size: 'sm' | 'md' | 'lg' = 'md') => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <Text
          key={i}
          style={{
            fontSize: size === 'lg' ? '64rpx' : size === 'md' ? '32rpx' : '24rpx',
            color: i <= count ? '#FFB300' : '#E5E6EB'
          }}
        >
          ★
        </Text>
      );
    }
    return stars;
  };

  const renderSubmitForm = () => (
    <View>
      <View className={`${styles.section} ${styles.bgWhite}`}>
        <View className={styles.sectionTitle}>
          <Text className={styles.icon}>⭐</Text>
          服务评分
        </View>
        <View className={styles.ratingSection}>
          <View className={styles.ratingStars}>
            {[1, 2, 3, 4, 5].map(star => (
              <Text
                key={star}
                className={styles.star}
                onClick={() => handleRating(star)}
                style={{ color: star <= formData.rating ? '#FFB300' : '#E5E6EB' }}
              >
                ★
              </Text>
            ))}
          </View>
          <Text className={styles.ratingText}>
            {renderStars(formData.rating, 'sm').map((s, i) => <Text key={i}>{s}</Text>)}
          </Text>
          <Text className={styles.ratingLabel}>{ratingLabels[formData.rating - 1]}</Text>
        </View>
      </View>

      <View className={`${styles.section} ${styles.bgWhite}`}>
        <View className={styles.sectionTitle}>
          <Text className={styles.icon}>📋</Text>
          评价信息
        </View>

        <View className={styles.formItem} onClick={handleRegistrationSelect}>
          <Text className={styles.label}>
            <Text className={styles.required}>*</Text>海葬记录
          </Text>
          <View className={styles.inputWrap}>
            <Text style={{ 
              fontSize: '28rpx', 
              color: formData.deceasedName ? '#1D2129' : '#C9CDD4'
            }}>
              {formData.deceasedName || '请选择海葬报名记录'}
            </Text>
            <Text style={{ fontSize: '28rpx', color: '#86909C', float: 'right' }}>›</Text>
          </View>
        </View>

        <View className={styles.formItem}>
          <Text className={styles.label}>
            <Text className={styles.required}>*</Text>服务评价
          </Text>
          <View className={styles.inputWrap}>
            <Textarea
              className={styles.textarea}
              placeholder="请输入您对本次服务的评价..."
              value={formData.content}
              onInput={(e) => handleInputChange('content', e.detail.value)}
              maxlength={500}
            />
            <View className={styles.charCount}>
              {formData.content.length}/500
            </View>
          </View>
        </View>

        <View className={styles.formItem}>
          <Text className={styles.label}>意见建议</Text>
          <View className={styles.inputWrap}>
            <Textarea
              className={styles.textarea}
              placeholder="请输入您的意见和建议（选填）..."
              value={formData.suggestion}
              onInput={(e) => handleInputChange('suggestion', e.detail.value)}
              maxlength={300}
            />
            <View className={styles.charCount}>
              {formData.suggestion.length}/300
            </View>
          </View>
        </View>
      </View>

      <View style={{ height: 40 }} />
    </View>
  );

  const renderHistory = () => (
    <View className={styles.feedbackList}>
      {feedbacks.length > 0 ? (
        feedbacks.map(fb => (
          <View key={fb.id} className={styles.feedbackItem}>
            <View className={styles.header}>
              <View style={{ flex: 1 }}>
                <Text style={{ fontSize: '30rpx', fontWeight: 600, color: '#1D2129', display: 'block' }}>
                  {fb.deceasedName || '未命名'}
                </Text>
                {fb.batchName && (
                  <Text style={{ fontSize: '24rpx', color: '#86909C', marginTop: '4rpx', display: 'block' }}>
                    {fb.batchName}
                  </Text>
                )}
              </View>
              <View style={{ textAlign: 'right' }}>
                <View className={styles.stars}>
                  {renderStars(fb.rating, 'sm').map((s, i) => <Text key={i}>{s}</Text>)}
                </View>
                <Text className={styles.date}>{formatDate(fb.createTime, 'YYYY-MM-DD HH:mm')}</Text>
              </View>
            </View>
            <Text className={styles.content}>{fb.content}</Text>
            {fb.suggestion && (
              <Text className={styles.suggestion}>💡 建议：{fb.suggestion}</Text>
            )}
          </View>
        ))
      ) : (
        <View className={styles.empty}>
          <Text className={styles.icon}>💬</Text>
          <Text className={styles.text}>暂无评价记录</Text>
        </View>
      )}
    </View>
  );

  return (
    <View className={styles.page}>
      <View className={styles.banner}>
        <Text className={styles.title}>服务回访</Text>
        <Text className={styles.subtitle}>您的意见是我们前进的动力</Text>
        <Text className={styles.decoration}>💬</Text>
      </View>

      <View className={styles.tabs}>
        <View
          className={classnames(styles.tabItem, activeTab === 'submit' && styles.active)}
          onClick={() => setActiveTab('submit')}
        >
          提交评价
        </View>
        <View
          className={classnames(styles.tabItem, activeTab === 'history' && styles.active)}
          onClick={() => setActiveTab('history')}
        >
          评价记录
        </View>
      </View>

      <ScrollView scrollY>
        {activeTab === 'submit' ? renderSubmitForm() : renderHistory()}
      </ScrollView>

      {activeTab === 'submit' && (
        <View className={styles.submitBtn} onClick={handleSubmit}>
          提交评价
        </View>
      )}
    </View>
  );
};

export default FeedbackPage;
