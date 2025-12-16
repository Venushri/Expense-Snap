import React, { useState, useRef, useEffect } from 'react';
import { StyleSheet, View, Text, Button, Alert, StatusBar } from 'react-native';
import { CameraType, useCameraPermissions } from 'expo-camera';
import * as MediaLibrary from 'expo-media-library';
import * as FileSystem from 'expo-file-system/legacy'; 
import AsyncStorage from '@react-native-async-storage/async-storage'; 
import { SafeAreaView } from 'react-native-safe-area-context';

// --- IMPORTS ---
import Header from '../components/Header';
import CameraScanner from '../components/CameraScanner';
import ExpenseForm from '../components/ExpenseForm';
import HistoryList from '../components/HistoryList';
import TabBar from '../components/TabBar';

export default function App() {
  const [currentTab, setCurrentTab] = useState('scan'); 
  const [historyData, setHistoryData] = useState([]);
  const [facing, setFacing] = useState<CameraType>('back');
  const [photo, setPhoto] = useState(null);
  
  // --- FORM STATE ---
  const [billName, setBillName] = useState('');
  const [billAmount, setBillAmount] = useState('');
  const [billDescription, setBillDescription] = useState(''); // <--- NEW STATE
  
  const cameraRef = useRef(null);
  const [cameraPermission, requestCameraPermission] = useCameraPermissions();
  const [mediaPermission, requestMediaPermission] = MediaLibrary.usePermissions();

  useEffect(() => {
    loadHistory();
  }, []);

  const loadHistory = async () => {
    const stored = await AsyncStorage.getItem('expense_history');
    if (stored) setHistoryData(JSON.parse(stored));
  };

  if (!cameraPermission || !cameraPermission.granted) {
    return (
      <View style={styles.centerContainer}>
        <Text style={{color: '#fff', marginBottom: 20}}>Camera permission needed.</Text>
        <Button title="Grant Permission" onPress={requestCameraPermission} />
      </View>
    );
  }

  const takePicture = async () => {
    if (cameraRef.current) {
      const data = await cameraRef.current.takePictureAsync({ quality: 0.5 });
      setPhoto(data);
    }
  };

  const discardPicture = () => {
    setPhoto(null);
    setBillName('');
    setBillAmount('');
    setBillDescription(''); // <--- CLEAR DESCRIPTION
  };

  const saveEntry = async () => {
    if (!billName || !billAmount) {
      Alert.alert("Missing Info", "Please enter a name and amount.");
      return;
    }
    if (!mediaPermission || !mediaPermission.granted) {
      const res = await requestMediaPermission();
      if (!res.granted) {
        Alert.alert("Error", "Need gallery access to save receipt.");
        return;
      }
    }
    try {
      const dateStr = new Date().toISOString().split('T')[0];
      const fileName = `${billName}_${dateStr}_$${billAmount}.jpg`.replace(/\s+/g, '_');
      const newPath = FileSystem.cacheDirectory + fileName;
      
      await FileSystem.moveAsync({ from: photo.uri, to: newPath });
      await MediaLibrary.createAssetAsync(newPath);

      const newEntry = {
        id: Date.now().toString(),
        name: billName,
        amount: billAmount,
        description: billDescription, // <--- SAVE DESCRIPTION
        date: dateStr,
        imageUri: newPath 
      };
      const updatedHistory = [newEntry, ...historyData];
      setHistoryData(updatedHistory);
      await AsyncStorage.setItem('expense_history', JSON.stringify(updatedHistory));
      
      Alert.alert("Success", "Bill saved!");
      discardPicture(); 
      setCurrentTab('bills'); // Fixed typo from your code (was 'bills', kept it consistent)
    } catch (error) {
      Alert.alert("Error", "Could not save.");
    }
  };

  const deleteItem = async (id) => {
    const updated = historyData.filter(item => item.id !== id);
    setHistoryData(updated);
    await AsyncStorage.setItem('expense_history', JSON.stringify(updated));
  };

  const renderContent = () => {
    if (currentTab === 'bills') {
      return <HistoryList data={historyData} onDelete={deleteItem} />;
    }

    if (photo) {
      return (
        <ExpenseForm 
          photoUri={photo.uri}
          billName={billName} setBillName={setBillName}
          billAmount={billAmount} setBillAmount={setBillAmount}
          billDescription={billDescription} setBillDescription={setBillDescription} // <--- PASS STATE
          onSave={saveEntry}
          onCancel={discardPicture}
        />
      );
    } else {
      return (
        <CameraScanner 
          cameraRef={cameraRef} 
          facing={facing} 
          onCapture={takePicture} 
        />
      );
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <Header />
      <View style={{ flex: 1 }}>
        {renderContent()}
      </View>
      {!photo && (
        <TabBar currentTab={currentTab} onTabChange={setCurrentTab} />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFF5F7' }, 
  centerContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#000' },
});