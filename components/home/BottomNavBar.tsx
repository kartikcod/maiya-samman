import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

type BottomNavItem = {
  id: string;
  label: string;
  icon: React.ReactNode;
  active?: boolean;
};

type BottomNavBarProps = {
  items: BottomNavItem[];
  onItemPress?: (id: string) => void;
};

export const BottomNavBar: React.FC<BottomNavBarProps> = ({ items, onItemPress }) => {
  return (
    <View style={styles.container}>
      {items.map(item => (
        <TouchableOpacity
          key={item.id}
          style={styles.navItem}
          activeOpacity={0.85}
          onPress={() => onItemPress?.(item.id)}
        >
          {item.icon}
          <Text style={[styles.navLabel, item.active && styles.navLabelActive]}>
            {item.label}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: '#ffffff',
    paddingVertical: 8,
    borderTopWidth: 1,
    borderTopColor: '#e5e7eb',
    justifyContent: 'space-around',
  },
  navItem: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  navLabel: {
    fontSize: 11,
    marginTop: 2,
    color: '#6b7280',
  },
  navLabelActive: {
    color: '#ff4b8b',
    fontWeight: '600',
  },
});

