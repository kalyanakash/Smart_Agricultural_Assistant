import tkinter as tk
from tkinter import ttk, messagebox
import pyttsx3
import requests

class SimpleAgriApp(tk.Tk):
    def __init__(self):
        super().__init__()
        self.title("Simple Agricultural Assistant")
        self.attributes('-fullscreen', True)  # Full screen mode

        self.seasons = ['Spring', 'Summer', 'Monsoon', 'Autumn', 'Winter']
        self.soils = ['Sandy', 'Loamy', 'Clay', 'Silty', 'Peaty', 'Chalky']

        self.config(bg="#d9f0d9")  # Light green bg

        # API Key input
        tk.Label(self, text="OpenWeather API Key:", font=("Arial", 14), bg="#d9f0d9").pack(pady=(20, 0))
        self.api_key_entry = ttk.Entry(self, width=50, show="*")
        self.api_key_entry.pack()

        # City input
        tk.Label(self, text="Enter City:", font=("Arial", 14), bg="#d9f0d9").pack(pady=(10, 0))
        self.city_entry = ttk.Entry(self, width=50)
        self.city_entry.pack()

        # Season selection
        tk.Label(self, text="Select Season:", font=("Arial", 20), bg="#d9f0d9").pack(pady=20)
        self.season_var = tk.StringVar(value=self.seasons[0])
        season_menu = ttk.OptionMenu(self, self.season_var, self.seasons[0], *self.seasons)
        season_menu.pack()

        # Soil type selection
        tk.Label(self, text="Select Soil Type:", font=("Arial", 20), bg="#d9f0d9").pack(pady=20)
        self.soil_var = tk.StringVar(value=self.soils[0])
        soil_menu = ttk.OptionMenu(self, self.soil_var, self.soils[0], *self.soils)
        soil_menu.pack()

        # Button to get advice
        btn = ttk.Button(self, text="Get Farming Advice & Weather", command=self.get_weather_and_advice)
        btn.pack(pady=40)

        # Weather display
        self.weather_label = tk.Label(self, text="", font=("Arial", 16), bg="#d9f0d9")
        self.weather_label.pack()

        # Advice display
        self.advice_text = tk.Text(self, width=80, height=15, font=("Arial", 16))
        self.advice_text.pack(pady=10)

    def get_weather_and_advice(self):
        api_key = self.api_key_entry.get().strip()
        city = self.city_entry.get().strip()
        if not api_key or not city:
            messagebox.showwarning("Input Error", "Please enter both API Key and City.")
            return

        # Fetch weather data
        weather = self.fetch_weather(city, api_key)
        if not weather:
            self.weather_label.config(text="Failed to get weather data. Check API key or city name.")
            return

        temp = weather.get('temp')
        desc = weather.get('description')
        humidity = weather.get('humidity')
        weather_str = f"Weather in {city}: {temp} °C, {desc.capitalize()}, Humidity: {humidity}%"
        self.weather_label.config(text=weather_str)

        # Generate advice
        season = self.season_var.get()
        soil = self.soil_var.get()

        advice = "Farming Advice:\n"
        if season == 'Spring':
            advice += "- Prepare soil with organic compost.\n"
        elif season == 'Summer':
            advice += "- Water crops early morning or late evening.\n"
        elif season == 'Monsoon':
            advice += "- Ensure good drainage to avoid waterlogging.\n"
        elif season == 'Autumn':
            advice += "- Harvest crops on time to avoid losses.\n"
        elif season == 'Winter':
            advice += "- Protect sensitive crops from frost.\n"

        advice += f"\nSoil Type ({soil}) Advice:\n"
        if soil == 'Sandy':
            advice += "- Add organic matter and mulch to retain moisture.\n"
        elif soil == 'Loamy':
            advice += "- Ideal soil, maintain balanced nutrients.\n"
        elif soil == 'Clay':
            advice += "- Improve drainage and aeration.\n"
        elif soil == 'Silty':
            advice += "- Avoid soil compaction and ensure drainage.\n"
        elif soil == 'Peaty':
            advice += "- Maintain acidity and moisture.\n"
        elif soil == 'Chalky':
            advice += "- Add organic matter to reduce alkalinity.\n"

        self.advice_text.delete('1.0', tk.END)
        self.advice_text.insert(tk.END, advice)

        # Speak advice aloud
        engine = pyttsx3.init()
        engine.say(advice)
        engine.runAndWait()

    def fetch_weather(self, city, api_key):
        try:
            url = f"http://api.openweathermap.org/data/2.5/weather?q={city}&appid={api_key}&units=metric"
            response = requests.get(url, timeout=10)
            data = response.json()
            if data.get('cod') != 200:
                return None
            return {
                'temp': data['main']['temp'],
                'description': data['weather'][0]['description'],
                'humidity': data['main']['humidity']
            }
        except Exception:
            return None

if __name__ == "__main__":
    app = SimpleAgriApp()
    app.mainloop()
