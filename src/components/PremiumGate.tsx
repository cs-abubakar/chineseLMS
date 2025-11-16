import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Modal } from 'react-native';
import { useAuth } from '../contexts/AuthContext';
import { useLanguage } from '../contexts/LanguageContext';

interface PremiumGateProps {
  visible: boolean;
  onClose: () => void;
  onUpgrade: () => void;
}

export function PremiumGate({ visible, onClose, onUpgrade }: PremiumGateProps) {
  const { t } = useLanguage();

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <View style={styles.modal}>
          <Text style={styles.title}>🔒 {t('premiumFeatures')}</Text>
          <Text style={styles.subtitle}>{t('unlockAllContent')}</Text>

          <View style={styles.featuresList}>
            <FeatureItem icon="✓" text={t('allHSKLevels')} />
            <FeatureItem icon="✓" text={t('unlimitedExams')} />
            <FeatureItem icon="✓" text={t('allVideoLectures')} />
            <FeatureItem icon="✓" text={t('grammarQuizzes')} />
            <FeatureItem icon="✓" text={t('performanceAnalytics')} />
            <FeatureItem icon="✓" text={t('adFree')} />
          </View>

          <View style={styles.pricing}>
            <View style={styles.priceOption}>
              <Text style={styles.priceLabel}>{t('monthly')}</Text>
              <Text style={styles.priceAmount}>$9.99</Text>
            </View>
            <View style={[styles.priceOption, styles.priceOptionHighlight]}>
              <View style={styles.saveBadge}>
                <Text style={styles.saveText}>{t('savePercent')}</Text>
              </View>
              <Text style={styles.priceLabel}>{t('yearly')}</Text>
              <Text style={styles.priceAmount}>$79.99</Text>
            </View>
          </View>

          <TouchableOpacity style={styles.upgradeButton} onPress={onUpgrade}>
            <Text style={styles.upgradeButtonText}>{t('upgradeToPremium')}</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.closeButton} onPress={onClose}>
            <Text style={styles.closeButtonText}>{t('close')}</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}

function FeatureItem({ icon, text }: { icon: string; text: string }) {
  return (
    <View style={styles.featureItem}>
      <Text style={styles.featureIcon}>{icon}</Text>
      <Text style={styles.featureText}>{text}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modal: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 24,
    width: '90%',
    maxWidth: 400,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1a1a1a',
    textAlign: 'center',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    marginBottom: 24,
  },
  featuresList: {
    marginBottom: 24,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  featureIcon: {
    fontSize: 20,
    color: '#2ecc71',
    marginRight: 12,
  },
  featureText: {
    fontSize: 16,
    color: '#495057',
  },
  pricing: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  priceOption: {
    flex: 1,
    backgroundColor: '#f8f9fa',
    padding: 16,
    borderRadius: 8,
    marginHorizontal: 4,
    alignItems: 'center',
  },
  priceOptionHighlight: {
    backgroundColor: '#e8f4f8',
    borderWidth: 2,
    borderColor: '#3498db',
  },
  saveBadge: {
    position: 'absolute',
    top: -10,
    backgroundColor: '#e74c3c',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
  },
  saveText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
  },
  priceLabel: {
    fontSize: 14,
    color: '#666',
    marginBottom: 4,
  },
  priceAmount: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1a1a1a',
  },
  upgradeButton: {
    backgroundColor: '#3498db',
    padding: 16,
    borderRadius: 8,
    marginBottom: 12,
  },
  upgradeButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
    textAlign: 'center',
  },
  closeButton: {
    padding: 12,
  },
  closeButtonText: {
    color: '#666',
    fontSize: 16,
    textAlign: 'center',
  },
});
