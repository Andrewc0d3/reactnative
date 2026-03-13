import React, { useState, useRef } from "react";
import {
  View,
  Text,
  Button,
  StyleSheet,
  ScrollView,
  Image,
  Animated
} from "react-native";

export default function App() {

  const equipos = [
    {
      nombre: "Real Madrid",
      descripcion: "El club más ganador de la Champions League y uno de los equipos más exitosos del fútbol mundial.",
      campeonatos: "1956, 1957, 1958, 1959, 1960, 1966, 1998, 2000, 2002, 2014, 2016, 2017, 2018, 2022",
      logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRnElLawqy8-VJgVH6VJYGejxcovGkcaudV9g&s",
      imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRRqgT8-v-45Ln8RbD_4yvzF7elk1X5x3dtwQ&s"
    },
    {
      nombre: "FC Barcelona",
      descripcion: "Equipo español conocido por su estilo de juego ofensivo y su histórica academia juvenil.",
      campeonatos: "1992, 2006, 2009, 2011, 2015",
      logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRur1keiwSUlYFmBVjAxBo-U9raPkefUUymOQ&s",
      imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRPj2x31W0ZOeqT2w3lMqKig0hOIBPa_T2L7Q&s"
    },
    {
      nombre: "Bayern Munich",
      descripcion: "El club alemán más exitoso y uno de los gigantes históricos del fútbol europeo.",
      campeonatos: "1974, 1975, 1976, 2001, 2013, 2020",
      logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTBshd2vsN4-Ak_hA0KTteQ3QDzYn2aWPgSZA&s",
      imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQrCssan6tSu53XMH5GbICrw1lze8pLkDxBUQ&s"
    },
    {
      nombre: "Liverpool",
      descripcion: "Club inglés con una de las aficiones más famosas del mundo.",
      campeonatos: "1977, 1978, 1981, 1984, 2005, 2019",
      logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSJjTKsuTIa_jWBRo9W2G-mBFKlC_pzj0lLIg&s",
      imagen: "https://gaztea.eus/content/dam/edukiak/irudiak/2019/06/01/20190601234021_liverpool-champions-efe_original_imagen.jpg"
    }
  ];

  const [equipo, setEquipo] = useState(null);
  const [mostrando, setMostrando] = useState(false);

  const spinValue = useRef(new Animated.Value(0)).current;

  const elegirAleatorio = () => {

    setMostrando(false);

    Animated.timing(spinValue, {
      toValue: 1,
      duration: 2000,
      useNativeDriver: true
    }).start(() => {

      const indice = Math.floor(Math.random() * equipos.length);
      setEquipo(equipos[indice]);
      setMostrando(true);

      spinValue.setValue(0);
    });
  };

  const spin = spinValue.interpolate({
    inputRange: [0, 1],
    outputRange: ["0deg", "720deg"]
  });

  return (

    <View style={styles.container}>

      <Text style={styles.titulo}>Sorteo de Campeón</Text>

      <Animated.Image
        style={[styles.trofeo, { transform: [{ rotate: spin }] }]}
        source={{
          uri: "https://cdn-icons-png.flaticon.com/512/4831/4831972.png"
        }}
      />

      <Button title="Sortear Campeón" onPress={elegirAleatorio} />

      {mostrando && equipo && (

        <ScrollView style={styles.card}>

          <Image source={{ uri: equipo.logo }} style={styles.logo} />

          <Text style={styles.nombre}>{equipo.nombre}</Text>

          <Image source={{ uri: equipo.imagen }} style={styles.imagen} />

          <Text style={styles.seccion}>Descripción</Text>
          <Text style={styles.texto}>{equipo.descripcion}</Text>

          <Text style={styles.seccion}>Años Campeón</Text>
          <Text style={styles.texto}>{equipo.campeonatos}</Text>

        </ScrollView>

      )}

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: "#0b1d3a",
    alignItems: "center",
    justifyContent: "center",
    padding: 20
  },

  titulo: {
    fontSize: 30,
    fontWeight: "bold",
    color: "white",
    marginBottom: 30
  },

  trofeo: {
    width: 120,
    height: 160,
    marginBottom: 30
  },

  card: {
    marginTop: 20,
    backgroundColor: "white",
    padding: 20,
    borderRadius: 10,
    width: "100%"
  },

  logo: {
    width: 80,
    height: 80,
    alignSelf: "center",
    marginBottom: 10
  },

  nombre: {
    fontSize: 22,
    fontWeight: "bold",
    textAlign: "center"
  },

  imagen: {
    width: "100%",
    height: 200,
    marginTop: 15,
    borderRadius: 10
  },

  seccion: {
    marginTop: 15,
    fontSize: 16,
    fontWeight: "bold"
  },

  texto: {
    marginTop: 5,
    fontSize: 15
  }

});