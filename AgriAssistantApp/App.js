import React, { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { 
  StyleSheet, 
  Text, 
  View, 
  TextInput, 
  TouchableOpacity, 
  ScrollView, 
  Alert,
  Image,
  ActivityIndicator 
} from 'react-native';
import * as ImagePicker from 'expo-image-picker';

export default function App() {
  const [city, setCity] = useState('');
  const [seasonIndex, setSeasonIndex] = useState(0);
  const [soilIndex, setSoilIndex] = useState(0);
  const [message, setMessage] = useState('Welcome to Agricultural Assistant! 🌾');
  const [selectedImage, setSelectedImage] = useState(null);
  const [diseaseAnalysis, setDiseaseAnalysis] = useState('');
  const [analyzing, setAnalyzing] = useState(false);

  const seasons = ['Spring', 'Summer', 'Monsoon', 'Autumn', 'Winter'];
  const soils = ['Sandy', 'Loamy', 'Clay', 'Silty', 'Peaty', 'Chalky'];

  // Disease database for crop analysis
  const diseaseDatabase = {
    'leaf_spot': {
      name: 'Leaf Spot Disease',
      symptoms: ['brown spots on leaves', 'yellowing around spots', 'leaf drop'],
      treatment: 'Apply fungicide, improve air circulation, remove affected leaves',
      prevention: 'Avoid overhead watering, maintain proper plant spacing'
    },
    'blight': {
      name: 'Blight',
      symptoms: ['dark lesions on leaves', 'wilting', 'stem rot'],
      treatment: 'Use copper-based fungicides, remove infected plants',
      prevention: 'Crop rotation, proper drainage, resistant varieties'
    },
    'rust': {
      name: 'Rust Disease',
      symptoms: ['orange/rust colored spots', 'powdery appearance', 'leaf yellowing'],
      treatment: 'Apply sulfur-based fungicide, improve air circulation',
      prevention: 'Avoid high humidity, water at soil level'
    },
    'mildew': {
      name: 'Powdery Mildew',
      symptoms: ['white powdery coating', 'leaf distortion', 'stunted growth'],
      treatment: 'Use neem oil or baking soda spray, increase air flow',
      prevention: 'Avoid overcrowding, morning watering'
    },
    'healthy': {
      name: 'Healthy Plant',
      symptoms: ['green vibrant leaves', 'no spots or discoloration', 'normal growth'],
      treatment: 'Continue current care routine',
      prevention: 'Maintain good practices: proper watering, fertilizing, and monitoring'
    }
  };

  const generateAdvice = () => {
    if (!city.trim()) {
      Alert.alert('Input Error', 'Please enter a city name.');
      return;
    }

    const season = seasons[seasonIndex];
    const soil = soils[soilIndex];
    
    let advice = `🌱 Farming Advice for ${city}:\n\n`;
    advice += `Season: ${season}\n`;
    advice += `Soil: ${soil}\n\n`;
    advice += "Basic farming tips:\n";
    advice += "- Monitor weather conditions\n";
    advice += "- Maintain proper soil moisture\n";
    advice += "- Use appropriate fertilizers\n";
    advice += "- Practice crop rotation\n";
    
    setMessage(advice);
  };

  // Image picker function
  const pickImage = async () => {
    // Request permission
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Permission needed', 'Please grant permission to access photos');
      return;
    }

    // Launch image picker
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.7,
    });

    if (!result.canceled) {
      setSelectedImage(result.assets[0].uri);
      setDiseaseAnalysis('');
    }
  };

  // Camera function
  const takePhoto = async () => {
    // Request permission
    const { status } = await ImagePicker.requestCameraPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Permission needed', 'Please grant permission to access camera');
      return;
    }

    // Launch camera
    const result = await ImagePicker.launchCameraAsync({
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.7,
    });

    if (!result.canceled) {
      setSelectedImage(result.assets[0].uri);
      setDiseaseAnalysis('');
    }
  };

  // Analyze crop disease (simulated AI analysis)
  const analyzeCropDisease = () => {
    if (!selectedImage) {
      Alert.alert('No Image', 'Please select or take a photo first');
      return;
    }

    setAnalyzing(true);
    
    // Simulate AI analysis with random results
    setTimeout(() => {
      const diseaseKeys = Object.keys(diseaseDatabase);
      const randomDisease = diseaseKeys[Math.floor(Math.random() * diseaseKeys.length)];
      const disease = diseaseDatabase[randomDisease];
      
      let analysis = `🔬 Disease Analysis Results:\n\n`;
      analysis += `Detected: ${disease.name}\n\n`;
      analysis += `Symptoms:\n`;
      disease.symptoms.forEach(symptom => {
        analysis += `• ${symptom}\n`;
      });
      analysis += `\nTreatment:\n${disease.treatment}\n\n`;
      analysis += `Prevention:\n${disease.prevention}\n\n`;
      analysis += `Confidence: ${Math.floor(Math.random() * 20 + 80)}%`;
      
      setDiseaseAnalysis(analysis);
      setAnalyzing(false);
    }, 2000); // Simulate 2 second analysis
  };

  const nextSeason = () => {
    setSeasonIndex((prev) => (prev + 1) % seasons.length);
  };

  const nextSoil = () => {
    setSoilIndex((prev) => (prev + 1) % soils.length);
  };

  return (
    <ScrollView style={styles.container}>
      <StatusBar style="auto" />
      
      <View style={styles.header}>
        <Text style={styles.title}>🌾 Agricultural Assistant</Text>
        <Text style={styles.subtitle}>Smart Farming Guidance</Text>
      </View>

      <View style={styles.form}>
        <Text style={styles.label}>City:</Text>
        <TextInput
          style={styles.input}
          value={city}
          onChangeText={setCity}
          placeholder="Enter city name"
        />

        <Text style={styles.label}>Select Season:</Text>
        <TouchableOpacity style={styles.selector} onPress={nextSeason}>
          <Text style={styles.selectorText}>{seasons[seasonIndex]}</Text>
          <Text style={styles.tapHint}>Tap to change</Text>
        </TouchableOpacity>

        <Text style={styles.label}>Select Soil Type:</Text>
        <TouchableOpacity style={styles.selector} onPress={nextSoil}>
          <Text style={styles.selectorText}>{soils[soilIndex]}</Text>
          <Text style={styles.tapHint}>Tap to change</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.button} onPress={generateAdvice}>
          <Text style={styles.buttonText}>Get Farming Advice</Text>
        </TouchableOpacity>

        {/* Disease Detection Section */}
        <Text style={styles.sectionTitle}>🔬 Crop Disease Detection</Text>
        
        <View style={styles.imageSection}>
          {selectedImage && (
            <Image source={{ uri: selectedImage }} style={styles.cropImage} />
          )}
          
          <View style={styles.imageButtons}>
            <TouchableOpacity style={styles.imageButton} onPress={takePhoto}>
              <Text style={styles.imageButtonText}>📷 Take Photo</Text>
            </TouchableOpacity>
            
            <TouchableOpacity style={styles.imageButton} onPress={pickImage}>
              <Text style={styles.imageButtonText}>🖼️ Choose Photo</Text>
            </TouchableOpacity>
          </View>
          
          {selectedImage && (
            <TouchableOpacity 
              style={[styles.button, analyzing && styles.buttonDisabled]} 
              onPress={analyzeCropDisease}
              disabled={analyzing}
            >
              {analyzing ? (
                <ActivityIndicator color="#fff" />
              ) : (
                <Text style={styles.buttonText}>Analyze Crop Disease</Text>
              )}
            </TouchableOpacity>
          )}
        </View>
      </View>

      <View style={styles.result}>
        <Text style={styles.messageText}>{message}</Text>
      </View>

      {diseaseAnalysis !== '' && (
        <View style={styles.result}>
          <Text style={styles.diseaseText}>{diseaseAnalysis}</Text>
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#d9f0d9',
  },
  header: {
    alignItems: 'center',
    padding: 20,
    paddingTop: 50,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#2d5016',
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 16,
    color: '#5a7c3a',
  },
  form: {
    padding: 20,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2d5016',
    marginBottom: 8,
    marginTop: 15,
  },
  input: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#a8c88a',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
  },
  selector: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#a8c88a',
    borderRadius: 8,
    padding: 15,
    alignItems: 'center',
  },
  selectorText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#2d5016',
  },
  tapHint: {
    fontSize: 12,
    color: '#5a7c3a',
    marginTop: 4,
  },
  button: {
    backgroundColor: '#5a7c3a',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 20,
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  result: {
    margin: 20,
    padding: 15,
    backgroundColor: '#fff',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#a8c88a',
  },
  messageText: {
    fontSize: 16,
    color: '#2d5016',
    lineHeight: 22,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2d5016',
    marginTop: 30,
    marginBottom: 15,
    textAlign: 'center',
  },
  imageSection: {
    alignItems: 'center',
    marginBottom: 20,
  },
  cropImage: {
    width: 200,
    height: 200,
    borderRadius: 10,
    marginBottom: 15,
    borderWidth: 2,
    borderColor: '#a8c88a',
  },
  imageButtons: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
    marginBottom: 15,
  },
  imageButton: {
    backgroundColor: '#8fbc8f',
    padding: 12,
    borderRadius: 8,
    minWidth: 120,
    alignItems: 'center',
  },
  imageButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
  buttonDisabled: {
    backgroundColor: '#a8c88a',
    opacity: 0.7,
  },
  diseaseText: {
    fontSize: 14,
    color: '#2d5016',
    lineHeight: 20,
  },
});
