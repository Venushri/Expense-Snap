import React, { useMemo } from 'react';
import { StyleSheet, Text, View, FlatList, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function HistoryList({ data, onDelete }) {
  
  // --- 1. CALCULATE TOTAL LOGIC ---
  const { totalAmount, monthName } = useMemo(() => {
    const now = new Date();
    const currentMonth = now.getMonth(); // 0 = Jan, 11 = Dec
    const currentYear = now.getFullYear();
    const monthStr = now.toLocaleString('default', { month: 'long' });

    const total = data.reduce((sum, item) => {
      const itemDate = new Date(item.date);
      // Only add if bill is from this Month and Year
      if (itemDate.getMonth() === currentMonth && itemDate.getFullYear() === currentYear) {
        return sum + parseFloat(item.amount || 0);
      }
      return sum;
    }, 0);

    return { totalAmount: total.toFixed(2), monthName: monthStr };
  }, [data]);


  // --- 2. REUSABLE COMPONENTS ---
  const SectionHeader = () => (
    <View style={styles.sectionHeader}>
      <View style={styles.titleRow}>
        <View style={styles.accentLine} />
        <Text style={styles.sectionTitle}>Your Bills</Text>
      </View>
      <View style={styles.countBadge}>
        <Text style={styles.countText}>
          {data.length} {data.length === 1 ? 'Item' : 'Items'}
        </Text>
      </View>
    </View>
  );

  const SummaryCard = () => (
    <View style={styles.summaryContainer}>
      <View style={styles.summaryCard}>
        <View>
          <Text style={styles.summaryLabel}>Total Spent • {monthName}</Text>
          <Text style={styles.summaryTotal}>₹{totalAmount}</Text>
        </View>
        <View style={styles.summaryIconCircle}>
           <Ionicons name="cash-outline" size={28} color="#606C38" />
        </View>
      </View>
    </View>
  );

  // --- 3. EMPTY STATE ---
  if (data.length === 0) {
    return (
      <View style={styles.historyContainer}>
        {/* Even if empty, show the 0.00 card so they feel ready to start */}
        <SummaryCard />
        <SectionHeader />
        
        <View style={styles.emptyState}>
          <View style={styles.emptyIconBg}>
            <Ionicons name="receipt-outline" size={50} color="#606C38" />
          </View>
          <Text style={styles.emptyText}>No receipts yet.</Text>
          <Text style={styles.emptySubText}>Snap a photo to add your first bill.</Text>
        </View>
      </View>
    );
  }

  // --- 4. LIST STATE ---
  return (
    <View style={styles.historyContainer}>
      
      {/* TOTAL CARD */}
      <SummaryCard />

      {/* HEADER */}
      <SectionHeader />
      
      {/* LIST */}
      <FlatList
        data={data}
        keyExtractor={item => item.id}
        contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 100 }}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <View style={styles.historyCard}>
            {/* Icon */}
            <View style={styles.iconBox}>
              <Ionicons name="wallet-outline" size={24} color="#606C38" />
            </View>

            {/* Details */}
            <View style={{ flex: 1, marginLeft: 15 }}>
              <Text style={styles.historyName}>{item.name}</Text>
              <Text style={styles.historyDate}>{item.date}</Text>
            </View>

            {/* Price & Delete */}
            <View style={styles.amountContainer}>
              <Text style={styles.historyAmount}>₹{item.amount}</Text>
              <TouchableOpacity onPress={() => onDelete(item.id)} style={styles.deleteBtn}>
                <Ionicons name="trash-outline" size={20} color="#BC4749" />
              </TouchableOpacity>
            </View>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  historyContainer: { flex: 1, backgroundColor: '#FFF5F7' }, 
  
  // --- SUMMARY CARD STYLES ---
  summaryContainer: { paddingHorizontal: 20, marginTop: 10 },
  summaryCard: {
    backgroundColor: '#606C38', // OLIVE BACKGROUND
    borderRadius: 25,
    padding: 25,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    shadowColor: "#606C38", shadowOffset: { width: 0, height: 8 }, shadowOpacity: 0.3, shadowRadius: 10, elevation: 8
  },
  summaryLabel: { color: '#EBEFDF', fontSize: 13, fontWeight: '600', letterSpacing: 1, textTransform: 'uppercase', marginBottom: 5 },
  summaryTotal: { color: '#FFFFFF', fontSize: 34, fontWeight: '800' },
  summaryIconCircle: { width: 50, height: 50, borderRadius: 25, backgroundColor: '#EBEFDF', justifyContent: 'center', alignItems: 'center' },

  // --- HEADER STYLES ---
  sectionHeader: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    paddingHorizontal: 25, marginTop: 25, marginBottom: 15,
  },
  titleRow: { flexDirection: 'row', alignItems: 'center' },
  accentLine: { width: 4, height: 24, backgroundColor: '#BC4749', borderRadius: 2, marginRight: 10 },
  sectionTitle: { fontSize: 20, fontWeight: '800', color: '#2C3E50', letterSpacing: 0.5 },
  countBadge: { backgroundColor: '#FFFFFF', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 20, borderWidth: 1, borderColor: '#EBEFDF' },
  countText: { fontSize: 12, fontWeight: '700', color: '#606C38' },

  // --- EMPTY STATE ---
  emptyState: { flex: 1, justifyContent: 'center', alignItems: 'center', marginTop: 20 },
  emptyIconBg: { width: 100, height: 100, borderRadius: 50, backgroundColor: '#FFFFFF', justifyContent: 'center', alignItems: 'center', marginBottom: 20, elevation: 2 },
  emptyText: { fontSize: 20, fontWeight: 'bold', color: '#2C3E50' },
  emptySubText: { fontSize: 14, color: '#888', marginTop: 5 },

  // --- LIST ITEM ---
  historyCard: { 
    flexDirection: 'row', backgroundColor: '#FFFFFF', padding: 18, borderRadius: 20, marginBottom: 12, alignItems: 'center',
    shadowColor: "#606C38", shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 8, elevation: 2
  },
  iconBox: { width: 50, height: 50, borderRadius: 18, backgroundColor: '#F4F6F0', justifyContent: 'center', alignItems: 'center' },
  historyName: { fontSize: 16, fontWeight: '700', color: '#2C3E50' },
  historyDate: { fontSize: 12, color: '#9CA3AF', marginTop: 2 },
  amountContainer: { flexDirection: 'row', alignItems: 'center', justifyContent: 'flex-end' },
  historyAmount: { fontSize: 16, fontWeight: '800', color: '#606C38', marginRight: 12 }, 
  deleteBtn: { padding: 8, backgroundColor: '#FFF0F0', borderRadius: 10 },
});