import React, { useContext } from 'react';
import { StyleSheet, Text, View, FlatList, Image, TouchableOpacity, Alert } from 'react-native';
import { CartContext } from '../context/CartContext';
import { Ionicons } from '@expo/vector-icons';

export default function PantallaCarrito() {
  const { carrito = [], cambiarCantidad, eliminarDelCarrito, vaciarCarrito } = useContext(CartContext) || {};

  const listaCarrito = Array.isArray(carrito) ? carrito : [];
  const subtotal = listaCarrito.reduce((acumulador, item) => acumulador + (item.price * item.cantidad), 0);
  const costoEnvio = subtotal * 0.05;
  const totalFinal = subtotal + costoEnvio;

  if (listaCarrito.length === 0) {
    return (
      <View style={styles.centro}>
        <Ionicons name="cart-outline" size={80} color="#888" />
        <Text style={styles.textoVacio}>Tu carrito está vacío</Text>
      </View>
    );
  }

  const procesarPago = () => {
    Alert.alert(
      '¡Pago exitoso!',
      'Gracias por tu compra. Tu pedido está en camino.',
      [
        {
          text: 'Aceptar',
          onPress: () => vaciarCarrito && vaciarCarrito()
        }
      ]
    );
  };

  return (
    <View style={styles.contenedor}>
      <FlatList
        data={listaCarrito}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={{ paddingBottom: 20 }}
        renderItem={({ item }) => (
          <View style={styles.tarjeta}>
            <Image source={{ uri: item.image }} style={styles.imagen} />
            
            <View style={styles.info}>
              <Text style={styles.titulo} numberOfLines={2}>{item.title}</Text>
              <Text style={styles.precio}>${(item.price * item.cantidad).toFixed(2)}</Text>

              <View style={styles.controles}>
                <View style={styles.grupoBotones}>
                  <TouchableOpacity onPress={() => cambiarCantidad && cambiarCantidad(item.id, 'restar')} style={styles.botonCirculo}>
                    <Ionicons name="remove" size={18} color="#FFF" />
                  </TouchableOpacity>
                  
                  <Text style={styles.cantidad}>{item.cantidad}</Text>
                  
                  <TouchableOpacity onPress={() => cambiarCantidad && cambiarCantidad(item.id, 'sumar')} style={styles.botonCirculo}>
                    <Ionicons name="add" size={18} color="#FFF" />
                  </TouchableOpacity>
                </View>

                <TouchableOpacity onPress={() => eliminarDelCarrito && eliminarDelCarrito(item.id)} style={styles.botonBasura}>
                  <Ionicons name="trash-outline" size={22} color="#FF5252" />
                </TouchableOpacity>
              </View>
            </View>
          </View>
        )}
      />

      <View style={styles.ticket}>
        <View style={styles.filaTicket}>
          <Text style={styles.textoTicket}>Subtotal:</Text>
          <Text style={styles.textoTicket}>${subtotal.toFixed(2)}</Text>
        </View>

        <View style={styles.filaTicket}>
          <Text style={styles.textoTicketEnvio}>Envío (5%):</Text>
          <Text style={styles.textoTicketEnvio}>${costoEnvio.toFixed(2)}</Text>
        </View>

        <View style={[styles.filaTicket, styles.filaTotal]}>
          <Text style={styles.textoTotal}>Total:</Text>
          <Text style={styles.textoTotalGrande}>${totalFinal.toFixed(2)}</Text>
        </View>

        <TouchableOpacity style={styles.botonPagar} onPress={procesarPago}>
          <Text style={styles.textoBotonPagar}>Proceder al Pago</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: { flex: 1, backgroundColor: '#0A0A0A' },
  centro: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#0A0A0A' },
  textoVacio: { color: '#888', fontSize: 18, marginTop: 10 },
  tarjeta: { 
    flexDirection: 'row', 
    backgroundColor: '#1A1A1A', 
    marginHorizontal: 15, 
    marginTop: 15, 
    borderRadius: 12, 
    padding: 12,
    alignItems: 'center' 
  },
  imagen: { 
    width: 70, 
    height: 70, 
    resizeMode: 'contain', 
    backgroundColor: '#FFF', 
    borderRadius: 8 
  },
  info: { 
    flex: 1, 
    marginLeft: 15, 
    justifyContent: 'space-between' 
  },
  titulo: { color: '#FFF', fontSize: 14, fontWeight: '600' },
  precio: { color: '#A259FF', fontSize: 16, fontWeight: 'bold', marginVertical: 4 },
  controles: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    justifyContent: 'space-between',
    marginTop: 6 
  },
  grupoBotones: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#262626',
    borderRadius: 20,
    paddingHorizontal: 6,
    paddingVertical: 2
  },
  botonCirculo: { 
    width: 28, 
    height: 28, 
    justifyContent: 'center', 
    alignItems: 'center' 
  },
  cantidad: { color: '#FFF', marginHorizontal: 10, fontSize: 15, fontWeight: 'bold' },
  botonBasura: { padding: 4 },

  ticket: { backgroundColor: '#1A1A1A', padding: 20, borderTopLeftRadius: 20, borderTopRightRadius: 20 },
  filaTicket: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10 },
  textoTicket: { color: '#CCC', fontSize: 16 },
  textoTicketEnvio: { color: '#888', fontSize: 14 },
  filaTotal: { borderTopWidth: 1, borderTopColor: '#333', paddingTop: 15, marginTop: 5 },
  textoTotal: { color: '#FFF', fontSize: 18, fontWeight: 'bold' },
  textoTotalGrande: { color: '#A259FF', fontSize: 22, fontWeight: '900' },
  botonPagar: { backgroundColor: '#A259FF', padding: 15, borderRadius: 30, alignItems: 'center', marginTop: 15 },
  textoBotonPagar: { color: '#FFF', fontSize: 16, fontWeight: 'bold' }
});