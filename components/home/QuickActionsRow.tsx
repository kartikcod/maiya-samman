import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

type QuickAction = {
  id: string;
  label: string;
  icon: React.ReactNode;
};

type QuickActionsRowProps = {
  actions: QuickAction[];
  onPressAction?: (id: string) => void;
};

export const QuickActionsRow: React.FC<QuickActionsRowProps> = ({
  actions,
  onPressAction,
}) => {
  return (
    <View style={styles.row}>
      {actions.map(action => (
        <TouchableOpacity
          key={action.id}
          style={styles.actionButton}
          activeOpacity={0.8}
          onPress={() => onPressAction?.(action.id)}
        >
          <View style={styles.iconWrapper}>{action.icon}</View>
          <Text style={styles.label}>{action.label}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  actionButton: {
    flex: 1,
    backgroundColor: '#ffffff',
    borderRadius: 16,
    paddingVertical: 14,
    paddingHorizontal: 12,
    marginHorizontal: 4,
    alignItems: 'flex-start',
    elevation: 2,
  },
  iconWrapper: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: '#f4f4ff',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  label: {
    fontSize: 13,
    fontWeight: '600',
    color: '#111827',
  },
});

