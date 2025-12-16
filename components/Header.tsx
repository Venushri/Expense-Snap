import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function Header() {
  return (
    <View style={styles.header}>
      <View style={styles.headerIconBg}>
         <Ionicons name="qr-code-outline" size={24} color="#FFF" />
      </View>
      <Text style={styles.headerTitle}>
        Expense <Text style={styles.headerHighlight}>Snap</Text>
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 25,
    paddingVertical: 15,
    justifyContent: 'center', // Kept it centered as per your code
  },
  headerIconBg: {
    width: 40, height: 40, 
    borderRadius: 12, 
    backgroundColor: '#606C38', // Olive Icon BG
    justifyContent: 'center', 
    alignItems: 'center', 
    marginRight: 12,
    shadowColor: "#606C38", shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.3, shadowRadius: 5
  },
  headerTitle: {
    fontSize: 24, 
    fontWeight: '800', 
    color: '#2C3E50',
  },
  headerHighlight: {
    color: '#BC4749', // Maroon Highlight
  }
});