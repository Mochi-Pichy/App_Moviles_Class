import { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  Button,
  TextInput,
  Alert
} from 'react-native';

export default function App() {
  const [pantallaActual, setPantallaActual] = useState('registro1');
  const [nombre, setNombre] = useState('');
  const [correo, setCorreo] = useState('');
  const [telefono, setTelefono] = useState('');
  const [password, setPassword] = useState('');

  const validarRegistro = () => {
    if (!nombre.trim() || !correo.trim() || !telefono.trim() || !password.trim()) {
      Alert.alert("Error", "Por favor, complete todos los campos.");
      return;
    }

    if (telefono.length !== 10) {
      Alert.alert("Error", "El número de teléfono debe tener 10 dígitos.");
      return;
    }

    if (!correo.includes('@') || !correo.includes('.')) {
      Alert.alert("Error", "Por favor, ingrese un correo electrónico válido.");
      return;
    }

    if (password.length < 6) {
      Alert.alert("Error", "La contraseña debe tener al menos 6 caracteres.");
      return;
    }

    Alert.alert(
      'Registro exitoso',
      `Hola ${nombre}, tu registro ha sido exitoso.`,
      [
        {
          text: 'Continuar',
          onPress: () => {
            setPantallaActual('bienvenida');
          }
        }
      ]
    );
  };

  const iniciarNuevoRegistro = () => {
    setNombre('');
    setCorreo('');
    setTelefono('');
    setPassword('');
    setPantallaActual('registro1');
  };

  // PANTALLA DE WELCOME / BIENVENIDA
  if (pantallaActual === 'bienvenida') {
    return (
      <View style={styles.contenedorCentrado}>
        <Text style={styles.title}>Welcome, {nombre}!</Text>
        <Text style={styles.subtitle}>Tu registro ha sido exitoso.</Text>
        
        <View style={styles.botonEspacio}>
          <Button title="Agregar Nuevo" onPress={iniciarNuevoRegistro} color="#1b38bb" />
        </View>
      </View>
    );
  }

  // PANTALLA DE FORMULARIO DE REGISTRO
  return (
    <View style={styles.contenedor}>
      <Text style={styles.title}>Registrar Cuenta</Text>

      <Text style={styles.etiqueta}>Nombre Completo</Text>
      <TextInput
        style={styles.input}
        placeholder="Ana Cristina Badillo Castañon"
        value={nombre}
        onChangeText={setNombre}
      />

      <Text style={styles.etiqueta}>Teléfono</Text>
      <TextInput
        style={styles.input}
        placeholder="1234567890"
        keyboardType="numeric"
        value={telefono}
        onChangeText={setTelefono}
      />

      <Text style={styles.etiqueta}>Correo Electrónico</Text>
      <TextInput
        style={styles.input}
        placeholder="ejemplo@correo.com"
        keyboardType="email-address"
        autoCapitalize="none"
        value={correo}
        onChangeText={setCorreo}
      />

      <Text style={styles.etiqueta}>Contraseña</Text>
      <TextInput
        style={styles.input}
        placeholder="********"
        secureTextEntry={true}
        value={password}
        onChangeText={setPassword}
      />

      <View style={styles.botonEspacio}>
        <Button title="Registrar" onPress={validarRegistro} color="#1b38bb" />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
    backgroundColor: '#fff',
  },
  contenedorCentrado: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    marginBottom: 20,
    textAlign: 'center',
  },
  etiqueta: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 5,
    color: '#333',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    marginBottom: 15,
    borderRadius: 6,
  },
  botonEspacio: {
    marginTop: 15,
  }
});