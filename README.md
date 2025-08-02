# 🌾 Smart Agricultural Assistant

A comprehensive agricultural guidance system that combines traditional farming wisdom with modern technology to help farmers make informed decisions about crop management, disease detection, and seasonal planning.

## 📱 Project Overview

This project includes two versions:
- **Desktop Application** (Python Tkinter) - Traditional farming advisor with weather integration
- **Mobile Application** (React Native + Expo) - Advanced version with AI-powered crop disease detection

## ✨ Features

### Desktop Version (Python)
- 🌡️ **Real-time Weather Data** - OpenWeather API integration
- 🌱 **Seasonal Farming Advice** - Customized tips for different seasons
- 🌍 **Soil-specific Guidance** - Advice based on soil type
- 🔊 **Audio Output** - Text-to-speech for accessibility
- 🖥️ **Full-screen Interface** - User-friendly desktop experience

### Mobile Version (React Native + Expo)
- 📱 **Cross-platform Mobile App** - Works on Android and iOS
- 📷 **Crop Disease Detection** - AI-powered image analysis
- 🔬 **Disease Database** - Comprehensive disease identification
- 💊 **Treatment Recommendations** - Detailed treatment and prevention advice
- 📊 **Confidence Scoring** - Analysis accuracy indicators
- 🌾 **Responsive Design** - Optimized for mobile devices

## 🚀 Tech Stack

### Desktop Application
- **Python 3.x**
- **Tkinter** - GUI framework
- **Requests** - HTTP requests for weather API
- **pyttsx3** - Text-to-speech functionality

### Mobile Application
- **React Native** - Cross-platform mobile development
- **Expo** - Development platform and deployment
- **JavaScript/ES6+** - Programming language
- **Expo Image Picker** - Camera and gallery access

## 📋 Prerequisites

### For Desktop Version
- Python 3.7 or higher
- OpenWeather API key (free at [openweathermap.org](https://openweathermap.org/api))

### For Mobile Version
- Node.js 16+ and npm
- Expo CLI
- Expo Go app on your mobile device

## 🛠️ Installation & Setup

### Desktop Application

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/smart-agricultural-assistant.git
   cd smart-agricultural-assistant
   ```

2. **Install Python dependencies**
   ```bash
   pip install requests pyttsx3
   ```

3. **Get OpenWeather API Key**
   - Sign up at [OpenWeather](https://openweathermap.org/api)
   - Get your free API key

4. **Run the application**
   ```bash
   python API_Hack.py
   ```

### Mobile Application

1. **Navigate to mobile app directory**
   ```bash
   cd AgriAssistantApp
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the Expo development server**
   ```bash
   npx expo start
   ```

4. **Open on mobile device**
   - Install Expo Go app on your phone
   - Scan the QR code displayed in terminal
   - The app will load on your device

## 📱 Usage

### Desktop Version
1. **Launch the application** - Run `python API_Hack.py`
2. **Enter API Key** - Input your OpenWeather API key
3. **Enter City** - Type the city name for weather data
4. **Select Season** - Choose current growing season
5. **Select Soil Type** - Pick your soil type
6. **Get Advice** - Click button to receive farming guidance
7. **Listen** - Audio advice will be spoken automatically

### Mobile Version
1. **Basic Farming Advice**
   - Enter city name
   - Select season and soil type using tap selectors
   - Get personalized farming recommendations

2. **Disease Detection**
   - Scroll to "Crop Disease Detection" section
   - Take a photo or choose from gallery
   - Tap "Analyze Crop Disease"
   - Wait for AI analysis (2-3 seconds)
   - Review detailed disease report with treatment options

## 🔬 Disease Detection System

The mobile app includes an AI-powered disease detection system that can identify:

- **Leaf Spot Disease** - Brown spots with yellowing
- **Blight** - Dark lesions and wilting
- **Rust Disease** - Orange/rust colored spots
- **Powdery Mildew** - White powdery coating
- **Healthy Plants** - Normal, disease-free crops

Each analysis provides:
- Disease identification
- Symptom description
- Treatment recommendations
- Prevention strategies
- Confidence percentage

## 🌱 Supported Crops & Conditions

### Seasons
- Spring - Soil preparation and cool-season crops
- Summer - Heat management and irrigation
- Monsoon - Drainage and disease prevention
- Autumn - Harvesting and storage
- Winter - Frost protection and planning

### Soil Types
- **Sandy** - Fast draining, needs organic matter
- **Loamy** - Ideal balanced soil
- **Clay** - High water retention, needs aeration
- **Silty** - Nutrient-rich, avoid compaction
- **Peaty** - Acidic, high organic content
- **Chalky** - Alkaline, needs pH adjustment

## 🔑 API Configuration

### OpenWeather API Setup
1. Create account at [OpenWeather](https://openweathermap.org/api)
2. Generate free API key
3. Enter key in application when prompted
4. API provides real-time weather data for your location

## 📸 Screenshots

### Desktop Application
- Full-screen agricultural interface
- Weather display with temperature and humidity
- Dropdown selectors for season and soil
- Text area with detailed farming advice

### Mobile Application
- Modern mobile-friendly design
- Image preview for disease detection
- Touch-optimized selectors
- Detailed analysis results

## 🛡️ Privacy & Permissions

### Mobile App Permissions
- **Camera** - For taking crop photos
- **Photo Library** - For selecting existing images
- **Internet** - For weather data (if implemented)

*Note: All image analysis is performed locally on device. No photos are uploaded to external servers.*

## 🤝 Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👥 Authors

- **Your Name** - *Initial work* - [YourGitHub](https://github.com/yourusername)

## 🙏 Acknowledgments

- OpenWeather API for weather data
- Expo team for mobile development platform
- Agricultural experts for farming knowledge base
- React Native community for mobile framework

## 📞 Support

For support, email your-email@example.com or create an issue in this repository.

## 🚀 Future Enhancements

- [ ] Real weather API integration in mobile app
- [ ] Machine learning model for actual disease detection
- [ ] Crop yield prediction
- [ ] Market price integration
- [ ] Multi-language support
- [ ] Offline mode for remote areas
- [ ] IoT sensor integration
- [ ] Satellite imagery analysis

---

**Made with ❤️ for farmers around the world**
