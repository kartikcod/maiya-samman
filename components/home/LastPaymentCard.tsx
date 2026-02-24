import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

type LastPaymentCardProps = {
  amountLabel: string;
  metaLabel: string;
  statusLabel: string;
  onReceiptPress?: () => void;
};

export const LastPaymentCard: React.FC<LastPaymentCardProps> = ({
  amountLabel,
  metaLabel,
  statusLabel,
  onReceiptPress,
}) => {
  return (
    <View style={styles.card}>
      <View style={styles.left}>
        <Text style={styles.label}>हालिया भुगतान</Text>
        <Text style={styles.amount}>{amountLabel}</Text>
        <Text style={styles.meta}>{metaLabel}</Text>
      </View>
      <View style={styles.right}>
        <Text style={styles.statusPill}>{statusLabel}</Text>
        <TouchableOpacity onPress={onReceiptPress}>
          <Text style={styles.viewText}>रसीद</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 14,
    marginTop: 14,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  left: {
    flex: 1,
  },
  label: {
    fontSize: 12,
    color: '#6b7280',
    marginBottom: 4,
  },
  amount: {
    fontSize: 18,
    fontWeight: '700',
    color: '#111827',
  },
  meta: {
    fontSize: 11,
    color: '#9ca3af',
    marginTop: 2,
  },
  right: {
    alignItems: 'flex-end',
  },
  statusPill: {
    backgroundColor: '#dcfce7',
    color: '#166534',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
    fontSize: 11,
    fontWeight: '600',
    marginBottom: 6,
  },
  viewText: {
    fontSize: 12,
    color: '#2563eb',
    fontWeight: '500',
  },
});

