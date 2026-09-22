import React, { useState, useEffect, useContext } from 'react';
import { 
  StyleSheet, 
  Text, 
  View, 
  FlatList, 
  Image, 
  TouchableOpacity, 
  TextInput, 
  ScrollView, 
  ActivityIndicator,
  Alert 
} from 'react-native';
import { CartContext } from '../context/CartContext';

export default function PantallaInicio() {
  const [productos, setProductos] = useState([]);
  const [categorias, setCategorias] = useState([]);
  const [categoriaSeleccionada, setCategoriaSeleccionada] = useState('Todos');
  const [busqueda, setBusqueda] = useState('');
  const [cargando, setCargando] = useState(true);

  // Traemos la función para agregar al carrito desde el Contexto
  const { agregarAlCarrito } = useContext(CartContext) || {};

  useEffect(() => {
    obtenerDatos();
  }, []);

  const obtenerDatos = async () => {
    try {
      const respProds = await fetch('https://fakestoreapi.com/products');
      const dataProds = await fetchResp(respProds);

      const respCats = await fetch('https://fakestoreapi.com/products/categories');
      const dataCats = await fetchResp(respCats);

      setProductos(dataProds);
      setCategorias(['Todos', ...dataCats]);
    } catch (error) {
      console.error('Error al cargar datos:', error);
    } finally {
      setCargando(false);
    }
  };

  const fetchResp = async (res) => {
    if (!res.ok) throw new Error('Error en la API');
    return await res.json();
  };

  const handleAgregar = (item) => {
    if (agregarAlCarrito) {
      agregarAlCarrito(item);
      Alert.alert('¡Producto agregado!', `${item.title} se añadió al carrito.`);
    }
  };

  // Filtrado dinámico por categoría y búsqueda
  const productosFiltrados = productos.filter((p) => {
    const coincideCategoria = categoriaSeleccionada === 'Todos' || p.category === categoriaSeleccionada;
    const coincideBusqueda = p.title.toLowerCase().includes(busqueda.toLowerCase());
    return coincideCategoria && coincideBusqueda;
  });

  if (cargando) {
    return (
      <View style={styles.centro}>
        <ActivityIndicator size="large" color="#A259FF" />
        <Text style={{ color: '#888', marginTop: 10 }}>Cargando catálogo...</Text>
      </View>
    );
  }

  return (
    <View style={styles.contenedor}>
      {/* Buscador */}
      <View style={styles.contenedorBuscador}>
        <TextInput
          style={styles.buscador}
          placeholder="Buscar producto..."
          placeholderTextColor="#888"
          value={busqueda}
          onChangeText={setBusqueda}
        />
      </View>

      {/* Categorías */}
      <View style={styles.contenedorCategorias}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {categorias.map((cat) => (
            <TouchableOpacity
              key={cat}
              style={[
                styles.chipCategoria,
                categoriaSeleccionada === cat && styles.chipSeleccionado
              ]}
              onPress={() => setCategoriaSeleccionada(cat)}
            >
              <Text
                style={[
                  styles.textoCategoria,
                  categoriaSeleccionada === cat && styles.textoCategoriaSeleccionado
                ]}
              >
                {cat}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Lista de Productos */}
      <FlatList
        data={productosFiltrados}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={{ padding: 15 }}
        renderItem={({ item }) => (
          <View style={styles.tarjetaProducto}>
            <Image source={{ uri: item.image }} style={styles.imagenProducto} />
            <View style={styles.detallesProducto}>
              <Text style={styles.tituloProducto} numberOfLines={2}>{item.title}</Text>
              <Text style={styles.precioProducto}>${item.price.toFixed(2)}</Text>
              
              <TouchableOpacity 
                style={styles.botonAgregar}
                onPress={() => handleAgregar(item)}
              >
                <Text style={styles.textoBotonAgregar}>Agregar al Carrito</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: { flex: 1, backgroundColor: '#0A0A0A' },
  centro: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#0A0A0A' },
  contenedorBuscador: { paddingHorizontal: 15, paddingTop: 15 },
  buscador: {
    backgroundColor: '#1A1A1A',
    color: '#FFF',
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderRadius: 10,
    fontSize: 15,
    borderWidth: 1,
    borderColor: '#333'
  },
  contenedorCategorias: { height: 50, marginTop: 10 },
  chipCategoria: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#1A1A1A',
    marginHorizontal: 5,
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#333'
  },
  chipSeleccionado: { backgroundColor: '#A259FF', borderColor: '#A259FF' },
  textoCategoria: { color: '#888', textTransform: 'capitalize', fontSize: 13, fontWeight: '600' },
  textoCategoriaSeleccionado: { color: '#FFF' },
  tarjetaProducto: {
    flexDirection: 'row',
    backgroundColor: '#1A1A1A',
    borderRadius: 12,
    padding: 12,
    marginBottom: 15,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#222'
  },
  imagenProducto: { width: 80, height: 80, resizeMode: 'contain', backgroundColor: '#FFF', borderRadius: 8 },
  detallesProducto: { flex: 1, marginLeft: 15 },
  tituloProducto: { color: '#FFF', fontSize: 14, fontWeight: '600', marginBottom: 4 },
  precioProducto: { color: '#A259FF', fontSize: 16, fontWeight: 'bold', marginBottom: 8 },
  botonAgregar: { backgroundColor: '#25D366', paddingVertical: 8, borderRadius: 6, alignItems: 'center' },
  textoBotonAgregar: { color: '#FFF', fontWeight: 'bold', fontSize: 13 }
});