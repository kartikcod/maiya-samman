import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

type EligibilityBannerProps = {
  title: string;
  description: string;
};

export const EligibilityBanner: React.FC<EligibilityBannerProps> = ({
  title,
  description,
}) => {
  return (
    <View style={styles.eligibilityCard}>
      <View style={styles.iconWrapper}>
        <Ionicons name="checkmark-circle" size={20} color="#16a34a" />
      </View>
      <View style={{ flex: 1 }}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.description}>{description}</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  eligibilityCard: {
    flexDirection: 'row',
    backgroundColor: '#ecfdf3',
    padding: 12,
    borderRadius: 12,
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  iconWrapper: {
    marginRight: 8,
    marginTop: 2,
  },
  title: {
    fontSize: 14,
    fontWeight: '600',
    color: '#166534',
    marginBottom: 2,
  },
  description: {
    fontSize: 12,
    color: '#166534',
  },
});

