import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View, ActivityIndicator, ScrollView, TouchableOpacity } from 'react-native';
import * as Location from 'expo-location';
import { StatusBar } from 'expo-status-bar';

const CIUDADES_PRUEBA = [
  { nombre: 'Local (GPS)', lat: null, lon: null },
  // Austria: Capital cultural con la mejor calidad de vida.
  { nombre: 'Viena', lat: 48.2082, lon: 16.3738 },
  // Suiza: Centro financiero global de alta calidad de vida.
  { nombre: 'Zúrich', lat: 47.3769, lon: 8.5417 },
  // Nueva Zelanda: Excelente infraestructura y entorno natural.
  { nombre: 'Auckland', lat: -36.8485, lon: 174.7633 },
  // Dinamarca: Destacada por su sostenibilidad y bienestar.
  { nombre: 'Copenhague', lat: 55.6761, lon: 12.5683 },
  // Suiza: Sede global de organismos e innovaciones.
  { nombre: 'Ginebra', lat: 46.2044, lon: 6.1432 },
  // Alemania: Núcleo económico de alta estabilidad urbana.
  { nombre: 'Fráncfort', lat: 50.1109, lon: 8.6821 },
  // Alemania: Ciudad con excelentes servicios de salud y seguridad.
  { nombre: 'Múnich', lat: 48.1351, lon: 11.5820 },
  // Canadá: Alta calidad de vida con balance de naturaleza.
  { nombre: 'Vancouver', lat: 49.2827, lon: -123.1207 },
  // Australia: Reconocida por su clima, playas y estándares sociales.
  { nombre: 'Sídney', lat: -33.8688, lon: 151.2093 },
  // Alemania: Importante centro de negocios y arte público.
  { nombre: 'Düsseldorf', lat: 51.2277, lon: 6.7735 },
];

export default function App() {
  const [ciudadSeleccionada, setCiudadSeleccionada] = useState(CIUDADES_PRUEBA[0]);
  const [clima, setClima] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [errorMsg, setErrorMsg] = useState(null);

  const obtenerClima = async (lat, lon) => {
    try {
      setCargando(true);
      setErrorMsg(null);
      const response = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`
      );
      const data = await response.json();
      setClima(data.current_weather);
    } catch (err) {
      setErrorMsg('Error al obtener los datos del clima.');
    } finally {
      setCargando(false);
    }
  };

  const cargarUbicacion = async () => {
    if (ciudadSeleccionada.lat !== null && ciudadSeleccionada.lon !== null) {
      obtenerClima(ciudadSeleccionada.lat, ciudadSeleccionada.lon);
    } else {
      try {
        setCargando(true);
        let { status } = await Location.requestForegroundPermissionsAsync();
        if (status !== 'granted') {
          setErrorMsg('Permiso de ubicación denegado.');
          setCargando(false);
          return;
        }

        let location = await Location.getCurrentPositionAsync({});
        obtenerClima(location.coords.latitude, location.coords.longitude);
      } catch (err) {
        setErrorMsg('Error al obtener la ubicación GPS.');
        setCargando(false);
      }
    }
  };

  useEffect(() => {
    cargarUbicacion();
  }, [ciudadSeleccionada]);

  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      <Text style={styles.titulo}>Práctica 8: Clima y Ubicación</Text>
      
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.selectorContainer}>
        {CIUDADES_PRUEBA.map((item, index) => (
          <TouchableOpacity
            key={index}
            style={[
              styles.botonCiudad,
              ciudadSeleccionada.nombre === item.nombre && styles.botonActivo
            ]}
            onPress={() => setCiudadSeleccionada(item)}
          >
            <Text style={styles.textoBoton}>{item.nombre}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <View style={styles.card}>
        <Text style={styles.ciudadNombre}>{ciudadSeleccionada.nombre}</Text>

        {cargando ? (
          <ActivityIndicator size="large" color="#4F46E5" />
        ) : errorMsg ? (
          <Text style={styles.errorText}>{errorMsg}</Text>
        ) : clima ? (
          <View style={styles.infoClima}>
            <Text style={styles.temperatura}>{clima.temperature} °C</Text>
            <Text style={styles.detalles}>Viento: {clima.windspeed} km/h</Text>
          </View>
        ) : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0F172A',
    paddingTop: 60,
    paddingHorizontal: 20,
  },
  titulo: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 20,
  },
  selectorContainer: {
    maxHeight: 50,
    marginBottom: 30,
  },
  botonCiudad: {
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 20,
    backgroundColor: '#1E293B',
    marginRight: 10,
    height: 40,
  },
  botonActivo: {
    backgroundColor: '#4F46E5',
  },
  textoBoton: {
    color: '#FFFFFF',
    fontWeight: '600',
  },
  card: {
    backgroundColor: '#1E293B',
    borderRadius: 16,
    padding: 30,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 200,
  },
  ciudadNombre: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 15,
  },
  temperatura: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#38BDF8',
    textAlign: 'center',
  },
  detalles: {
    fontSize: 16,
    color: '#94A3B8',
    marginTop: 10,
    textAlign: 'center',
  },
  errorText: {
    color: '#EF4444',
    fontSize: 16,
    textAlign: 'center',
  },
});