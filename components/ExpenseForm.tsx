import React from 'react';
import { 
  StyleSheet, Text, View, TouchableOpacity, Image, TextInput, 
  KeyboardAvoidingView, Platform, TouchableWithoutFeedback, Keyboard
} from 'react-native';

export default function ExpenseForm({ 
  photoUri, billName, setBillName, billAmount, setBillAmount, onSave, onCancel 
}) {
  return (
    <KeyboardAvoidingView 
      style={{ flex: 1, backgroundColor: '#FFF5F7' }} 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'} 
      keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 100} // <--- FORCES BUTTONS UP ON ANDROID
    >
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <View style={{ flex: 1 }}>
          
          {/* 1. IMAGE CONTAINER (Shrinks when keyboard opens) */}
          <View style={styles.imageContainer}>
             <Image source={{ uri: photoUri }} style={styles.previewImage} />
          </View>
          
          {/* 2. FORM CONTAINER (Fixed at bottom) */}
          <View style={styles.formCard}>
            <View style={styles.handleBar} />
            <Text style={styles.formTitle}>New Expense</Text>
            
            <Text style={styles.label}>Bill Name</Text>
            <TextInput 
              style={styles.input} 
              placeholder="e.g. Sunday Brunch" 
              placeholderTextColor="#A0A0A0"
              value={billName}
              onChangeText={setBillName}
            />

            <Text style={styles.label}>Amount (₹)</Text>
            <TextInput 
              style={styles.input} 
              placeholder="0.00" 
              placeholderTextColor="#A0A0A0"
              keyboardType="numeric"
              value={billAmount}
              onChangeText={setBillAmount}
            />

            <View style={styles.btnRow}>
              <TouchableOpacity style={styles.cancelBtn} onPress={onCancel}>
                <Text style={styles.cancelText}>Retake</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.saveBtn} onPress={onSave}>
                <Text style={styles.saveText}>Save Bill</Text>
              </TouchableOpacity>
            </View>
          </View>

        </View>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  imageContainer: {
    flex: 1, // Acts as a spring
    width: '100%',
    overflow: 'hidden',
    backgroundColor: '#000', // Black bg so it looks neat if image shrinks weirdly
  },
  previewImage: { 
    flex: 1, 
    width: '100%', 
    resizeMode: 'contain' // Changed to 'contain' so you see the whole receipt even when squished
  },
  formCard: { 
    backgroundColor: '#FFFFFF', 
    padding: 25, 
    borderTopLeftRadius: 30, 
    borderTopRightRadius: 30,
    // Removed negative margin to ensure layout calculation is accurate
    shadowColor: "#000",
    shadowOffset: { width: 0, height: -5 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 10,
  },
  handleBar: {
    width: 40, height: 4, backgroundColor: '#E0E0E0', borderRadius: 2,
    alignSelf: 'center', marginBottom: 15
  },
  formTitle: { fontSize: 24, fontWeight: '800', color: '#2C3E50', marginBottom: 20 },
  label: { fontSize: 13, fontWeight: '600', color: '#606C38', marginBottom: 8, textTransform: 'uppercase', letterSpacing: 1 },
  input: { 
    backgroundColor: '#F9F9F9', 
    borderRadius: 15, 
    padding: 15, 
    fontSize: 18, 
    color: '#333',
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#EEE'
  },
  btnRow: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 10 },
  cancelBtn: { 
    flex: 1, padding: 18, marginRight: 10, borderRadius: 15, 
    backgroundColor: '#FFF0F0', alignItems: 'center', borderWidth: 1, borderColor: '#FFD1D1' 
  },
  saveBtn: { 
    flex: 1, padding: 18, marginLeft: 10, borderRadius: 15, 
    backgroundColor: '#606C38', alignItems: 'center', 
    shadowColor: "#606C38", shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.3, shadowRadius: 5, elevation: 5
  },
  cancelText: { fontWeight: 'bold', fontSize: 16, color: '#BC4749' }, 
  saveText: { fontWeight: 'bold', fontSize: 16, color: '#FFF' },
});