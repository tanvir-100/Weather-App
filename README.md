# Weather App

A modern weather application built with React, Vite, and Material-UI that fetches real-time weather data using the OpenWeatherMap API.

## Features

- Search weather by city name
- Display current temperature, humidity, and weather conditions
- Dynamic weather icons based on conditions
- Responsive design using Material-UI components
- Fast development with Vite
- ESLint configured for code quality

## Tech Stack

- **React** - JavaScript library for building user interfaces
- **Vite** - Next generation front-end build tool
- **Material-UI** - React component library
- **OpenWeatherMap API** - Real-time weather data

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository
   ```bash
   git clone https://github.com/YOUR_USERNAME/weather-app.git
   cd weather-app
   ```

2. Install dependencies
   ```bash
   npm install
   ```

3. Create a `.env.local` file and add your OpenWeatherMap API key
   ```
   VITE_API_KEY=your_api_key_here
   ```
   Get your free API key from [OpenWeatherMap](https://openweathermap.org/api)

4. Start the development server
   ```bash
   npm run dev
   ```

5. Open your browser and navigate to `http://localhost:5173`

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run lint` - Run ESLint
- `npm run preview` - Preview production build

## Usage

1. Enter a city name in the search box
2. Click the Search button
3. View the current weather conditions for that city

## License

This project is open source and available under the MIT License.
