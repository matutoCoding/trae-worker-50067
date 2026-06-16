import React, { useState, useEffect } from 'react';
import { View, Text, Input, Image, ScrollView } from '@tarojs/components';
import Taro from '@tarojs/taro';
import styles from './index.module.scss';
import { getUrnTypes } from '@/data/registration';
import { getBatchList } from '@/data/schedule';
import { UrnType, Batch, Registration } from '@/types';
import { showToast, formatDate, formatCurrency, generateId } from '@/utils';
import { getRegistrations, addRegistration } from '@/store';
import classnames from 'classnames';

const RegistrationPage: React.FC = () => {
  const [step, setStep] = useState(1);
  const [urnTypes, setUrnTypes] = useState<UrnType[]>([]);
  const [batches, setBatches] = useState<Batch[]>([]);
  const [registrations, setRegistrations] = useState<Registration[]>([]);
  const [selectedTab, setSelectedTab] = useState('form');

  const [formData, setFormData] = useState({
    deceasedName: '',
    deceasedGender: '男',
    deceasedAge: '',
    relation: '',
    batchId: '',
    batchName: '',
    applicantName: '',
    applicantPhone: '',
    applicantIdCard: '',
    address: '',
    urnType: 'urn001',
    familyCount: 1
  });

  useEffect(() => {
    loadData();
  }, []);

  useEffect(() => {
    if (selectedTab === 'list') {
      getRegistrations().then(data => setRegistrations(data));
    }
  }, [selectedTab]);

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
      const [urnData, batchData, regData] = await Promise.all([
        getUrnTypes(),
        getBatchList('upcoming'),
        getRegistrations()
      ]);
      setUrnTypes(urnData);
      setBatches(batchData);
      setRegistrations(regData);
      if (batchData.length > 0 && !formData.batchId) {
        setFormData(prev => ({
          ...prev,
          batchId: batchData[0].id,
          batchName: batchData[0].name
        }));
      }
    } catch (error) {
      console.error('[Registration] 加载数据失败:', error);
    }
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleUrnSelect = (urnId: string) => {
    setFormData(prev => ({
      ...prev,
      urnType: urnId
    }));
  };

  const handleBatchSelect = () => {
    const batchOptions = batches.map(b => b.name);
    Taro.showActionSheet({
      itemList: batchOptions,
      success: (res) => {
        const selectedBatch = batches[res.tapIndex];
        setFormData(prev => ({
          ...prev,
          batchId: selectedBatch.id,
          batchName: selectedBatch.name
        }));
      }
    });
  };

  const handleGenderSelect = (gender: string) => {
    setFormData(prev => ({
      ...prev,
      deceasedGender: gender
    }));
  };

  const validateStep1 = () => {
    if (!formData.deceasedName) {
      showToast('请输入逝者姓名');
      return false;
    }
    if (!formData.deceasedAge) {
      showToast('请输入逝者年龄');
      return false;
    }
    if (!formData.relation) {
      showToast('请输入与逝者关系');
      return false;
    }
    if (!formData.batchId) {
      showToast('请选择海葬批次');
      return false;
    }
    return true;
  };

  const validateStep2 = () => {
    if (!formData.applicantName) {
      showToast('请输入申请人姓名');
      return false;
    }
    if (!formData.applicantPhone) {
      showToast('请输入联系电话');
      return false;
    }
    if (!/^1\d{10}$/.test(formData.applicantPhone)) {
      showToast('请输入正确的手机号');
      return false;
    }
    if (!formData.applicantIdCard) {
      showToast('请输入身份证号');
      return false;
    }
    return true;
  };

  const handleNext = () => {
    if (step === 1 && !validateStep1()) return;
    if (step === 2 && !validateStep2()) return;
    if (step < 3) {
      setStep(step + 1);
    }
  };

  const handlePrev = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  const handleSubmit = async () => {
    try {
      Taro.showLoading({ title: '提交中...', mask: true });
      const now = new Date();
      const createTime = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}:${String(now.getSeconds()).padStart(2, '0')}`;
      
      const newRegistration: Registration = {
        id: generateId(),
        batchId: formData.batchId,
        batchName: formData.batchName,
        deceasedName: formData.deceasedName,
        deceasedGender: formData.deceasedGender,
        deceasedAge: parseInt(formData.deceasedAge) || 0,
        relation: formData.relation,
        applicantName: formData.applicantName,
        applicantPhone: formData.applicantPhone,
        applicantIdCard: formData.applicantIdCard,
        address: formData.address,
        urnType: formData.urnType,
        familyCount: parseInt(String(formData.familyCount)) || 1,
        status: 'pending',
        createTime
      };
      
      await addRegistration(newRegistration);
      Taro.hideLoading();
      showToast('报名成功', 'success');
      console.log('[Registration] 报名成功:', newRegistration.id);
      
      setTimeout(async () => {
        const updatedList = await getRegistrations();
        setRegistrations(updatedList);
        setSelectedTab('list');
        setStep(1);
        setFormData({
          deceasedName: '',
          deceasedGender: '男',
          deceasedAge: '',
          relation: '',
          batchId: batches.length > 0 ? batches[0].id : '',
          batchName: batches.length > 0 ? batches[0].name : '',
          applicantName: '',
          applicantPhone: '',
          applicantIdCard: '',
          address: '',
          urnType: 'urn001',
          familyCount: 1
        });
      }, 1000);
    } catch (error) {
      Taro.hideLoading();
      console.error('[Registration] 提交失败:', error);
      showToast('提交失败，请重试');
    }
  };

  const renderMyRegistrations = () => (
    <View>
      {registrations.length > 0 ? (
        registrations.map(reg => (
          <View key={reg.id} className={styles.formSection}>
            <View className={styles.sectionTitle}>
              <Text className={styles.icon}>�️</Text>
              逝者：{reg.deceasedName}
            </View>
            <View className={styles.formItem}>
              <Text className={styles.label}>报名批次</Text>
              <View className={styles.inputWrap}>
                <Text>{reg.batchName}</Text>
              </View>
            </View>
            <View className={styles.formItem}>
              <Text className={styles.label}>申请人</Text>
              <View className={styles.inputWrap}>
                <Text>{reg.applicantName}（{reg.relation}）</Text>
              </View>
            </View>
            <View className={styles.formItem}>
              <Text className={styles.label}>联系电话</Text>
              <View className={styles.inputWrap}>
                <Text>{reg.applicantPhone}</Text>
              </View>
            </View>
            <View className={styles.formItem}>
              <Text className={styles.label}>家属人数</Text>
              <View className={styles.inputWrap}>
                <Text>{reg.familyCount} 人</Text>
              </View>
            </View>
            <View className={styles.formItem}>
              <Text className={styles.label}>报名状态</Text>
              <View className={styles.inputWrap}>
                <Text style={{ 
                  color: reg.status === 'approved' ? '#00B42A' : 
                         reg.status === 'rejected' ? '#F53F3F' : 
                         reg.status === 'completed' ? '#1E88E5' : '#FF7D00',
                  fontWeight: 600
                }}>
                  {reg.status === 'pending' ? '待审核' : 
                   reg.status === 'approved' ? '已通过' : 
                   reg.status === 'rejected' ? '已拒绝' : '已完成'}
                </Text>
              </View>
            </View>
            <View className={styles.formItem}>
              <Text className={styles.label}>提交时间</Text>
              <View className={styles.inputWrap}>
                <Text style={{ fontSize: '24rpx', color: '#86909C' }}>{reg.createTime}</Text>
              </View>
            </View>
          </View>
        ))
      ) : (
        <View style={{ padding: '80rpx 0', textAlign: 'center' }}>
          <Text style={{ fontSize: '48rpx' }}>📭</Text>
          <Text style={{ fontSize: '28rpx', color: '#86909C', marginTop: '16rpx', display: 'block' }}>
            暂无报名记录
          </Text>
        </View>
      )}
    </View>
  );

  const renderForm = () => (
    <View>
      <View className={styles.stepIndicator}>
        <View className={styles.step}>
          <View className={classnames(styles.num, step >= 1 && (step > 1 ? styles.done : styles.active))}>
            {step > 1 ? '✓' : '1'}
          </View>
          <Text className={classnames(styles.label, step === 1 && styles.active)}>逝者信息</Text>
        </View>
        <View className={classnames(styles.line, step > 1 && styles.done)} />
        <View className={styles.step}>
          <View className={classnames(styles.num, step >= 2 && (step > 2 ? styles.done : styles.active))}>
            {step > 2 ? '✓' : '2'}
          </View>
          <Text className={classnames(styles.label, step === 2 && styles.active)}>申请人信息</Text>
        </View>
        <View className={classnames(styles.line, step > 2 && styles.done)} />
        <View className={styles.step}>
          <View className={classnames(styles.num, step >= 3 && styles.active)}>3</View>
          <Text className={classnames(styles.label, step === 3 && styles.active)}>确认提交</Text>
        </View>
      </View>

      {step === 1 && (
        <View>
          <View className={styles.formSection}>
            <View className={styles.sectionTitle}>
              <Text className={styles.icon}>🕯️</Text>
              逝者信息
            </View>
            <View className={styles.formItem}>
              <Text className={styles.label}>
                <Text className={styles.required}>*</Text>姓名
              </Text>
              <View className={styles.inputWrap}>
                <Input
                  className={styles.input}
                  placeholder="请输入逝者姓名"
                  value={formData.deceasedName}
                  onInput={(e) => handleInputChange('deceasedName', e.detail.value)}
                />
              </View>
            </View>
            <View className={styles.formItem}>
              <Text className={styles.label}>
                <Text className={styles.required}>*</Text>性别
              </Text>
              <View className={styles.inputWrap}>
                <View className={styles.genderGroup}>
                  <View
                    className={classnames(styles.genderItem, formData.deceasedGender === '男' && styles.active)}
                    onClick={() => handleGenderSelect('男')}
                  >
                    男
                  </View>
                  <View
                    className={classnames(styles.genderItem, formData.deceasedGender === '女' && styles.active)}
                    onClick={() => handleGenderSelect('女')}
                  >
                    女
                  </View>
                </View>
              </View>
            </View>
            <View className={styles.formItem}>
              <Text className={styles.label}>
                <Text className={styles.required}>*</Text>年龄
              </Text>
              <View className={styles.inputWrap}>
                <Input
                  className={styles.input}
                  type="number"
                  placeholder="请输入逝者年龄"
                  value={formData.deceasedAge}
                  onInput={(e) => handleInputChange('deceasedAge', e.detail.value)}
                />
              </View>
            </View>
            <View className={styles.formItem}>
              <Text className={styles.label}>
                <Text className={styles.required}>*</Text>与逝者关系
              </Text>
              <View className={styles.inputWrap}>
                <Input
                  className={styles.input}
                  placeholder="如：父子、母女"
                  value={formData.relation}
                  onInput={(e) => handleInputChange('relation', e.detail.value)}
                />
              </View>
            </View>
          </View>

          <View className={styles.formSection}>
            <View className={styles.sectionTitle}>
              <Text className={styles.icon}>📅</Text>
              选择批次
            </View>
            <View className={styles.formItem} onClick={handleBatchSelect}>
              <Text className={styles.label}>
                <Text className={styles.required}>*</Text>海葬批次
              </Text>
              <View className={styles.inputWrap}>
                <View className={styles.batchSelect}>
                  {formData.batchName || '请选择批次'}
                </View>
                <Text className={styles.arrow}>›</Text>
              </View>
            </View>
          </View>

          <View className={styles.formSection}>
            <View className={styles.sectionTitle}>
              <Text className={styles.icon}>📦</Text>
              骨灰盒选择
            </View>
            <View className={styles.urnList}>
              {urnTypes.map(urn => (
                <View
                  key={urn.id}
                  className={classnames(styles.urnItem, formData.urnType === urn.id && styles.selected)}
                  onClick={() => handleUrnSelect(urn.id)}
                >
                  <Image className={styles.urnImg} src={urn.image} mode="aspectFill" />
                  <View className={styles.urnInfo}>
                    <Text className={styles.name}>{urn.name}</Text>
                    <Text className={styles.desc}>{urn.description}</Text>
                    <Text className={classnames(styles.price, urn.price === 0 && styles.free)}>
                      {urn.price === 0 ? '免费' : formatCurrency(urn.price)}
                    </Text>
                  </View>
                </View>
              ))}
            </View>
          </View>
        </View>
      )}

      {step === 2 && (
        <View>
          <View className={styles.formSection}>
            <View className={styles.sectionTitle}>
              <Text className={styles.icon}>👤</Text>
              申请人信息
            </View>
            <View className={styles.formItem}>
              <Text className={styles.label}>
                <Text className={styles.required}>*</Text>姓名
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
                  placeholder="请输入手机号码"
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
                  value={formData.applicantIdCard}
                  onInput={(e) => handleInputChange('applicantIdCard', e.detail.value)}
                />
              </View>
            </View>
            <View className={styles.formItem}>
              <Text className={styles.label}>联系地址</Text>
              <View className={styles.inputWrap}>
                <Input
                  className={styles.input}
                  placeholder="请输入联系地址（选填）"
                  value={formData.address}
                  onInput={(e) => handleInputChange('address', e.detail.value)}
                />
              </View>
            </View>
            <View className={styles.formItem}>
              <Text className={styles.label}>随行家属</Text>
              <View className={styles.inputWrap}>
                <View style={{ display: 'flex', alignItems: 'center' }}>
                  <View
                    style={{
                      width: 48,
                      height: 48,
                      borderRadius: 24,
                      background: '#F2F3F5',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: 32
                    }}
                    onClick={() => setFormData(prev => ({ ...prev, familyCount: Math.max(1, prev.familyCount - 1) }))}
                  >
                    -
                  </View>
                  <Text style={{ margin: '0 32rpx', fontSize: '32rpx', fontWeight: 600, minWidth: 60, textAlign: 'center' }}>
                    {formData.familyCount} 人
                  </Text>
                  <View
                    style={{
                      width: 48,
                      height: 48,
                      borderRadius: 24,
                      background: '#1E88E5',
                      color: '#fff',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: 32
                    }}
                    onClick={() => setFormData(prev => ({ ...prev, familyCount: Math.min(10, prev.familyCount + 1) }))}
                  >
                    +
                  </View>
                </View>
              </View>
            </View>
          </View>
        </View>
      )}

      {step === 3 && (
        <View>
          <View className={styles.formSection}>
            <View className={styles.sectionTitle}>
              <Text className={styles.icon}>📋</Text>
              信息确认
            </View>
            <View className={styles.formItem}>
              <Text className={styles.label}>逝者姓名</Text>
              <View className={styles.inputWrap}>
                <Text>{formData.deceasedName}</Text>
              </View>
            </View>
            <View className={styles.formItem}>
              <Text className={styles.label}>性别/年龄</Text>
              <View className={styles.inputWrap}>
                <Text>{formData.deceasedGender} / {formData.deceasedAge}岁</Text>
              </View>
            </View>
            <View className={styles.formItem}>
              <Text className={styles.label}>海葬批次</Text>
              <View className={styles.inputWrap}>
                <Text>{formData.batchName}</Text>
              </View>
            </View>
            <View className={styles.formItem}>
              <Text className={styles.label}>申请人</Text>
              <View className={styles.inputWrap}>
                <Text>{formData.applicantName}（{formData.relation}）</Text>
              </View>
            </View>
            <View className={styles.formItem}>
              <Text className={styles.label}>联系电话</Text>
              <View className={styles.inputWrap}>
                <Text>{formData.applicantPhone}</Text>
              </View>
            </View>
            <View className={styles.formItem}>
              <Text className={styles.label}>随行家属</Text>
              <View className={styles.inputWrap}>
                <Text>{formData.familyCount} 人</Text>
              </View>
            </View>
          </View>

          <View className={styles.noticeBox}>
            <Text className={styles.title}>📌 温馨提示</Text>
            <Text className={styles.text}>
              提交后，工作人员将在3个工作日内审核您的报名信息，请保持电话畅通。
              审核通过后将通过短信通知您具体的集合时间和地点。
            </Text>
          </View>
        </View>
      )}

      <View style={{ height: 120 }} />

      {step < 3 && (
        <View className={styles.submitBtn} onClick={handleNext}>
          下一步
        </View>
      )}
      {step === 3 && (
        <View className={styles.submitBtn} onClick={handleSubmit}>
          提交报名
        </View>
      )}
    </View>
  );

  return (
    <View className={styles.page}>
      <View style={{ display: 'flex', background: '#fff', boxShadow: '0 2rpx 12rpx rgba(0,0,0,0.08)' }}>
        <View
          style={{
            flex: 1,
            textAlign: 'center',
            padding: '24rpx 0',
            fontSize: '28rpx',
            color: selectedTab === 'form' ? '#1E88E5' : '#86909C',
            fontWeight: selectedTab === 'form' ? 600 : 400,
            position: 'relative'
          }}
          onClick={() => setSelectedTab('form')}
        >
          在线报名
          {selectedTab === 'form' && (
            <View style={{ position: 'absolute', bottom: 0, left: '50%', transform: 'translateX(-50%)', width: 48, height: 6, background: '#1E88E5', borderRadius: 3 }} />
          )}
        </View>
        <View
          style={{
            flex: 1,
            textAlign: 'center',
            padding: '24rpx 0',
            fontSize: '28rpx',
            color: selectedTab === 'list' ? '#1E88E5' : '#86909C',
            fontWeight: selectedTab === 'list' ? 600 : 400,
            position: 'relative'
          }}
          onClick={() => setSelectedTab('list')}
        >
          我的报名
          {selectedTab === 'list' && (
            <View style={{ position: 'absolute', bottom: 0, left: '50%', transform: 'translateX(-50%)', width: 48, height: 6, background: '#1E88E5', borderRadius: 3 }} />
          )}
        </View>
      </View>

      <ScrollView scrollY>
        {selectedTab === 'form' ? renderForm() : renderMyRegistrations()}
      </ScrollView>
    </View>
  );
};

export default RegistrationPage;
