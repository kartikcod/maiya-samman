import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';

type HomeHeaderProps = {
  appTitle: string;
  greeting: string;
  name: string;
  tagline: string;
};

export const HomeHeader: React.FC<HomeHeaderProps> = ({
  appTitle,
  greeting,
  name,
  tagline,
}) => {
  return (
    <View style={styles.headerWrapper}>
      <View style={styles.appBar}>
        <Text style={styles.appTitle}>{appTitle}</Text>
        <Ionicons name="notifications-outline" size={22} color="#fff" />
      </View>

      <LinearGradient
        colors={['#ff4b8b', '#a103c5']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.profileCard}
      >
        <View>
          <Text style={styles.helloText}>{greeting}</Text>
          <Text style={styles.nameText}>{name}</Text>
          <Text style={styles.subtitleText}>{tagline}</Text>
        </View>
        <View style={styles.avatarCircle}>
          <Text style={styles.avatarText}>{name.charAt(0)}</Text>
        </View>
      </LinearGradient>
    </View>
  );
};

const styles = StyleSheet.create({
  headerWrapper: {
    marginBottom: 16,
  },
  appBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  appTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#111827',
  },
  profileCard: {
    borderRadius: 20,
    padding: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    elevation: 4,
  },
  helloText: {
    fontSize: 14,
    color: '#ffe4f1',
  },
  nameText: {
    fontSize: 20,
    fontWeight: '700',
    color: '#ffffff',
    marginTop: 2,
  },
  subtitleText: {
    fontSize: 12,
    color: '#ffe4f1',
    marginTop: 6,
  },
  avatarCircle: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    color: '#fff',
    fontSize: 20,
    fontWeight: '700',
  },
});

