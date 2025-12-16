import React from 'react';
import { StyleSheet, View, TouchableOpacity, Text } from 'react-native';
import { CameraView } from 'expo-camera';

export default function CameraScanner({ cameraRef, facing, onCapture }) {
  return (
    <View style={styles.container}>
      <View style={styles.cameraFrame}>
        <CameraView style={{ flex: 1 }} facing={facing} ref={cameraRef} />
        
        {/* Helper Text */}
        <View style={styles.topOverlay}>
          <Text style={styles.scanText}>Snap Receipt</Text>
        </View>

        {/* Capture Button */}
        <View style={styles.captureOverlay}>
          <TouchableOpacity style={styles.captureBtn} onPress={onCapture}>
            <View style={styles.captureInner} />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    // paddingHorizontal: 20, // Space on sides
    paddingBottom: 100,     // Space for Tab Bar
    paddingTop: 10,
    paddingLeft: 20,
    paddingRight: 20,
  },
  cameraFrame: {
    flex: 1,
    borderRadius: 10,      // Rounded Corners
    overflow: 'hidden',    // Clips the camera to the rounded corners
    backgroundColor: '#000',
    elevation: 5,          // Shadow for Android
    shadowColor: '#000',   // Shadow for iOS
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 5,
  },
  topOverlay: { 
    position: 'absolute', top: 20, alignSelf: 'center', 
    backgroundColor: 'rgba(0,0,0,0.6)', paddingHorizontal: 15, paddingVertical: 8, borderRadius: 20 
  },
  scanText: { color: '#FFF', fontWeight: '600', fontSize: 12, letterSpacing: 0.5 },
  captureOverlay: { position: 'absolute', bottom: 30, width: '100%', alignItems: 'center' },
  captureBtn: { 
    width: 70, height: 70, borderRadius: 35, borderWidth: 4, borderColor: '#FFF', 
    justifyContent: 'center', alignItems: 'center', backgroundColor: 'rgba(255,255,255,0.2)' 
  },
  captureInner: { width: 54, height: 54, borderRadius: 27, backgroundColor: '#FFF' },
});