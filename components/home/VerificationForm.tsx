import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

type VerificationFormProps = {
  fullName: string;
  aadhaarMasked: string;
  mobilePlaceholder: string;
  onVerifyPress?: () => void;
};

type InputLikeBoxProps = {
  value: string;
  placeholder?: boolean;
};

const InputLikeBox: React.FC<InputLikeBoxProps> = ({ value, placeholder }) => {
  return (
    <View style={[styles.inputBox, placeholder && styles.inputPlaceholderBox]}>
      <Text style={placeholder ? styles.inputPlaceholderText : styles.inputValue}>{value}</Text>
    </View>
  );
};

export const VerificationForm: React.FC<VerificationFormProps> = ({
  fullName,
  aadhaarMasked,
  mobilePlaceholder,
  onVerifyPress,
}) => {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>स्वत: सत्यापन</Text>

      <Text style={styles.fieldLabel}>पूरा नाम (आधार के अनुसार)</Text>
      <InputLikeBox value={fullName} />

      <Text style={styles.fieldLabel}>आधार नंबर</Text>
      <InputLikeBox value={aadhaarMasked} />

      <Text style={styles.fieldLabel}>आपका मोबाइल नंबर</Text>
      <InputLikeBox value={mobilePlaceholder} placeholder />

      <TouchableOpacity
        style={styles.primaryButton}
        activeOpacity={0.85}
        onPress={onVerifyPress}
      >
        <Text style={styles.primaryButtonText}>विवरण सत्यापित करें</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 18,
    padding: 16,
    marginTop: 14,
  },
  title: {
    fontSize: 15,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 10,
  },
  fieldLabel: {
    fontSize: 12,
    color: '#6b7280',
    marginTop: 8,
    marginBottom: 4,
  },
  inputBox: {
    backgroundColor: '#f9fafb',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  inputPlaceholderBox: {
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  inputValue: {
    fontSize: 13,
    color: '#111827',
  },
  inputPlaceholderText: {
    fontSize: 13,
    color: '#9ca3af',
  },
  primaryButton: {
    marginTop: 14,
    borderRadius: 999,
    overflow: 'hidden',
    backgroundColor: '#ff4b8b',
    alignItems: 'center',
    paddingVertical: 12,
  },
  primaryButtonText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '600',
  },
});

