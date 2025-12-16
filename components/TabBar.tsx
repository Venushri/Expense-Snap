import React from 'react';
import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function TabBar({ currentTab, onTabChange }) {
  return (
    <View style={styles.tabContainer}>
      <View style={styles.floatingBar}>
        <TouchableOpacity 
          style={styles.tabItem} 
          onPress={() => onTabChange('scan')}
        >
          <Ionicons 
            name={currentTab === 'scan' ? "camera" : "camera-outline"} 
            size={26} 
            color={currentTab === 'scan' ? '#606C38' : '#A0A0A0'} 
          />
          <Text style={[styles.tabText, currentTab === 'scan' && styles.activeTab]}>Scan</Text>
        </TouchableOpacity>

        <View style={styles.divider} />

        <TouchableOpacity 
          style={styles.tabItem} 
          onPress={() => onTabChange('bills')}
        >
          <Ionicons 
            name={currentTab === 'bills' ? "file-tray-full" : "file-tray-full-outline"} 
            size={26} 
            color={currentTab === 'bills' ? '#606C38' : '#A0A0A0'} 
          />
          <Text style={[styles.tabText, currentTab === 'bills' && styles.activeTab]}>Bills</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  tabContainer: {
    position: 'absolute', bottom: 13, width: '100%', alignItems: 'center', backgroundColor: 'transparent'
  },
  floatingBar: {
    flexDirection: 'row', width: '85%', height: 70, backgroundColor: '#FFFFFF', borderRadius: 35,
    alignItems: 'center', justifyContent: 'space-evenly',
    shadowColor: "#000", shadowOffset: { width: 0, height: 5 }, shadowOpacity: 0.1, shadowRadius: 10, elevation: 10
  },
  divider: { width: 1, height: 30, backgroundColor: '#F0F0F0' },
  tabItem: { alignItems: 'center', justifyContent: 'center', width: 80 },
  tabText: { fontSize: 11, color: '#A0A0A0', marginTop: 4, fontWeight: '600' },
  activeTab: { color: '#606C38' } // <--- OLIVE
});