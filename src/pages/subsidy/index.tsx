import React, { useState, useEffect } from 'react';
import { View, Text, Input, ScrollView } from '@tarojs/components';
import Taro from '@tarojs/taro';
import styles from './index.module.scss';
import StatusTag from '@/components/StatusTag';
import { getRegistrations } from '@/store';
import { getSubsidies, addSubsidy } from '@/store';
import { SubsidyApplication, Registration } from '@/types';
import { showToast, formatCurrency, formatDate, generateId } from '@/utils';
import classnames from 'classnames';

const SubsidyPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>('apply');
  const [subsidies, setSubsidies] = useState<SubsidyApplication[]>([]);
  const [registrations, setRegistrations] = useState<Registration[]>([]);
  
  const [formData, setFormData] = useState({
    applicantName: '',
    applicantPhone: '',
    idCard: '',
    bankName: '',
    bankAccount: '',
    deceasedName: '',
    relation: '',
    registrationId: ''
  });

  useEffect(() => {
    loadData();
  }, []);

  useEffect(() => {
    if (activeTab === 'records') {
      getSubsidies().then(data => setSubsidies(data));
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
      const [subData, regData] = await Promise.all([
        getSubsidies(),
        getRegistrations()
      ]);
      setSubsidies(subData);
      setRegistrations(regData);
    } catch (error) {
      console.error('[Subsidy] 加载数据失败:', error);
    }
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleRegistrationSelect = () => {
    if (registrations.length === 0) {
      showToast('暂无报名记录');
      return;
    }
    const options = registrations.map(r => `${r.deceasedName} - ${r.batchName}`);
    Taro.showActionSheet({
      itemList: options,
      success: (res) => {
        const selected = registrations[res.tapIndex];
        setFormData(prev => ({
          ...prev,
          registrationId: selected.id,
          deceasedName: selected.deceasedName,
          relation: selected.relation,
          applicantName: selected.applicantName,
          applicantPhone: selected.applicantPhone
        }));
      }
    });
  };

  const validateForm = () => {
    if (!formData.registrationId) {
      showToast('请选择海葬报名记录');
      return false;
    }
    if (!formData.idCard) {
      showToast('请输入身份证号');
      return false;
    }
    if (!formData.bankName) {
      showToast('请输入开户银行');
      return false;
    }
    if (!formData.bankAccount) {
      showToast('请输入银行账号');
      return false;
    }
    return true;
  };

  const handleSubmit = async () => {
    if (!validateForm()) return;
    
    try {
      Taro.showLoading({ title: '提交中...', mask: true });
      const now = new Date();
      const createTime = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}:${String(now.getSeconds()).padStart(2, '0')}`;
      
      const newSubsidy: SubsidyApplication = {
        id: generateId(),
        applicantName: formData.applicantName,
        applicantPhone: formData.applicantPhone,
        idCard: formData.idCard,
        bankName: formData.bankName,
        bankAccount: formData.bankAccount,
        deceasedName: formData.deceasedName,
        relation: formData.relation,
        registrationId: formData.registrationId,
        status: 'pending',
        amount: 2000,
        createTime
      };
      
      await addSubsidy(newSubsidy);
      Taro.hideLoading();
      showToast('提交成功', 'success');
      console.log('[Subsidy] 补贴申请提交成功:', newSubsidy.id);
      
      setTimeout(async () => {
        const updatedList = await getSubsidies();
        setSubsidies(updatedList);
        setActiveTab('records');
        setFormData({
          applicantName: '',
          applicantPhone: '',
          idCard: '',
          bankName: '',
          bankAccount: '',
          deceasedName: '',
          relation: '',
          registrationId: ''
        });
      }, 1000);
    } catch (error) {
      Taro.hideLoading();
      console.error('[Subsidy] 提交失败:', error);
      showToast('提交失败，请重试');
    }
  };

  const renderApplyForm = () => (
    <View>
      <View className={styles.noticeBox}>
        <View className={styles.title}>
          <Text className={styles.icon}>💰</Text>
          惠民海葬补贴
        </View>
        <Text className={styles.text}>
          为鼓励绿色殡葬，本市户籍居民参加海葬可申请2000元惠民补贴。
          补贴将在海葬仪式完成后15个工作日内发放至指定银行账户。
        </Text>
      </View>

      <View className={`${styles.section} ${styles.bgWhite}`}>
        <View className={styles.sectionTitle}>
          <Text className={styles.icon}>📋</Text>
          申领信息
        </View>

        <View className={styles.formItem} onClick={handleRegistrationSelect}>
          <Text className={styles.label}>
            <Text className={styles.required}>*</Text>海葬记录
          </Text>
          <View className={styles.inputWrap}>
            <Text style={{ 
              fontSize: '28rpx', 
              color: formData.deceasedName ? '#1D2129' : '#C9CDD4',
              flex: 1
            }}>
              {formData.deceasedName || '请选择海葬报名记录'}
            </Text>
            <Text style={{ fontSize: '28rpx', color: '#86909C' }}>›</Text>
          </View>
        </View>

        <View className={styles.formItem}>
          <Text className={styles.label}>
            <Text className={styles.required}>*</Text>申请人
          </Text>
          <View className={styles.inputWrap}>
            <Input
              className={styles.input}
              placeholder="请输入申请人姓名"
              value={formData.applicantName}
              onInput={(e) => handleInputChange('applicantName', e.detail.value)}
            />
          </View>
        </View>

        <View className={styles.formItem}>
          <Text className={styles.label}>
            <Text className={styles.required}>*</Text>联系电话
          </Text>
          <View className={styles.inputWrap}>
            <Input
              className={styles.input}
              type="number"
              placeholder="请输入联系电话"
              value={formData.applicantPhone}
              onInput={(e) => handleInputChange('applicantPhone', e.detail.value)}
            />
          </View>
        </View>

        <View className={styles.formItem}>
          <Text className={styles.label}>
            <Text className={styles.required}>*</Text>身份证号
          </Text>
          <View className={styles.inputWrap}>
            <Input
              className={styles.input}
              placeholder="请输入身份证号码"
              value={formData.idCard}
              onInput={(e) => handleInputChange('idCard', e.detail.value)}
            />
          </View>
        </View>
      </View>

      <View className={`${styles.section} ${styles.bgWhite}`}>
        <View className={styles.sectionTitle}>
          <Text className={styles.icon}>🏦</Text>
          银行账户信息
        </View>

        <View className={styles.formItem}>
          <Text className={styles.label}>
            <Text className={styles.required}>*</Text>开户银行
          </Text>
          <View className={styles.inputWrap}>
            <Input
              className={styles.input}
              placeholder="如：中国工商银行"
              value={formData.bankName}
              onInput={(e) => handleInputChange('bankName', e.detail.value)}
            />
          </View>
        </View>

        <View className={styles.formItem}>
          <Text className={styles.label}>
            <Text className={styles.required}>*</Text>银行账号
          </Text>
          <View className={styles.inputWrap}>
            <Input
              className={styles.input}
              type="number"
              placeholder="请输入银行账号"
              value={formData.bankAccount}
              onInput={(e) => handleInputChange('bankAccount', e.detail.value)}
            />
          </View>
        </View>
      </View>

      <View style={{ height: 40 }} />
    </View>
  );

  const renderRecords = () => (
    <View className={styles.recordList}>
      {subsidies.length > 0 ? (
        subsidies.map(sub => (
          <View key={sub.id} className={styles.recordItem}>
            <View className={styles.header}>
              <Text className={styles.name}>{sub.deceasedName}</Text>
              <StatusTag status={sub.status} size="md" />
            </View>
            <View className={styles.body}>
              <View className={styles.row}>
                <Text className={styles.label}>申请人</Text>
                <Text className={styles.value}>{sub.applicantName}（{sub.relation}）</Text>
              </View>
              <View className={styles.row}>
                <Text className={styles.label}>补贴金额</Text>
                <Text className={styles.value} style={{ color: '#00B42A', fontWeight: 600 }}>
                  {formatCurrency(sub.amount)}
                </Text>
              </View>
              <View className={styles.row}>
                <Text className={styles.label}>申请时间</Text>
                <Text className={styles.value}>{formatDate(sub.createTime, 'YYYY-MM-DD HH:mm')}</Text>
              </View>
              {sub.approveTime && (
                <View className={styles.row}>
                  <Text className={styles.label}>审核时间</Text>
                  <Text className={styles.value}>{formatDate(sub.approveTime, 'YYYY-MM-DD HH:mm')}</Text>
                </View>
              )}
            </View>
          </View>
        ))
      ) : (
        <View className={styles.empty}>
          <Text className={styles.icon}>📋</Text>
          <Text className={styles.text}>暂无申领记录</Text>
        </View>
      )}
    </View>
  );

  return (
    <View className={styles.page}>
      <View className={styles.banner}>
        <Text className={styles.amount}>
          <Text className={styles.symbol}>¥</Text>2000
        </Text>
        <Text className={styles.title}>惠民海葬补贴</Text>
        <Text className={styles.decoration}>💰</Text>
      </View>

      <View className={styles.tabs}>
        <View
          className={classnames(styles.tabItem, activeTab === 'apply' && styles.active)}
          onClick={() => setActiveTab('apply')}
        >
          在线申领
        </View>
        <View
          className={classnames(styles.tabItem, activeTab === 'records' && styles.active)}
          onClick={() => setActiveTab('records')}
        >
          申领记录
        </View>
      </View>

      <ScrollView scrollY>
        {activeTab === 'apply' ? renderApplyForm() : renderRecords()}
      </ScrollView>

      {activeTab === 'apply' && (
        <View className={styles.submitBtn} onClick={handleSubmit}>
          提交申请
        </View>
      )}
    </View>
  );
};

export default SubsidyPage;
