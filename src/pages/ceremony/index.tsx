import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView } from '@tarojs/components';
import styles from './index.module.scss';
import { getCeremonySteps } from '@/data/memorial';
import { CeremonyStep } from '@/types';
import classnames from 'classnames';

const CeremonyPage: React.FC = () => {
  const [steps, setSteps] = useState<CeremonyStep[]>([]);
  const [currentStep, setCurrentStep] = useState<CeremonyStep | null>(null);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const data = await getCeremonySteps();
      setSteps(data);
      const current = data.find(s => s.status === 'current');
      setCurrentStep(current || null);
    } catch (error) {
      console.error('[Ceremony] 加载数据失败:', error);
    }
  };

  const totalDuration = steps.reduce((total, step) => {
    const match = step.duration.match(/(\d+)/);
    return total + (match ? parseInt(match[1]) : 0);
  }, 0);

  return (
    <View className={styles.page}>
      <View className={styles.banner}>
        <Text className={styles.title}>撒海仪式流程</Text>
        <Text className={styles.subtitle}>庄重肃穆 送最后一程</Text>
        <Text className={styles.decoration}>🌊</Text>
      </View>

      {currentStep && (
        <View className={styles.currentStep}>
          <Text className={styles.label}>当前环节</Text>
          <Text className={styles.title}>{currentStep.title}</Text>
          <Text className={styles.desc}>{currentStep.description}</Text>
          <Text className={styles.time}>预计时长：{currentStep.duration}</Text>
        </View>
      )}

      <ScrollView scrollY>
        <View className={styles.timeline}>
          <View className={styles.timelineTitle}>
            <Text className={styles.icon}>📋</Text>
            仪式流程（约{totalDuration}分钟）
          </View>
          <View className={styles.stepList}>
            {steps.map((step, index) => (
              <View key={step.id} className={styles.stepItem}>
                <View
                  className={classnames(
                    styles.stepDot,
                    step.status === 'completed' && styles.completed,
                    step.status === 'current' && styles.current
                  )}
                >
                  {step.status === 'completed' ? '✓' : step.step}
                </View>
                <View className={styles.stepContent}>
                  <View
                    className={classnames(
                      styles.stepTitle,
                      step.status === 'completed' && styles.completed,
                      step.status === 'current' && styles.current
                    )}
                  >
                    <Text>{step.title}</Text>
                    <Text className={styles.duration}>{step.duration}</Text>
                  </View>
                  <Text
                    className={classnames(
                      styles.stepDesc,
                      step.status === 'completed' && styles.completed
                    )}
                  >
                    {step.description}
                  </Text>
                </View>
              </View>
            ))}
          </View>
        </View>

        <View className={styles.noticeBox}>
          <View className={styles.title}>
            <Text className={styles.icon}>📌</Text>
            温馨提示
          </View>
          <View style={{ paddingLeft: '16rpx' }}>
            <Text style={{ fontSize: '26rpx', color: '#4E5969', lineHeight: 1.8 }}>
              1. 请携带本人身份证原件，按时到达指定码头集合{'\n'}
              2. 建议穿着素色服装，以示对逝者的尊重{'\n'}
              3. 船上备有饮用水和急救药品，有需要可联系工作人员{'\n'}
              4. 晕船的家属请提前服用晕船药{'\n'}
              5. 仪式过程中请保持肃穆，不要大声喧哗{'\n'}
              6. 请遵守工作人员指挥，确保安全
            </Text>
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

export default CeremonyPage;
