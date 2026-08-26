import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  Image,
} from 'react-native';

import styles from './styles.js';
import { buscarUsuario } from './services/personagem';

export default function App() {
  const [carregando, setCarregando] = useState(true);
  const [usuario, setUsuario] = useState([]);
  const [usuarioSelecionado, setUsuarioSelecionado] = useState(null);
  const [pesquisa, setPesquisa] = useState('');

  const personagensFiltrados = usuario.filter((personagem) =>
    personagem.name.toLowerCase().includes(pesquisa.toLowerCase())
  );

  useEffect(() => {
    carragarUsuario();
  }, []);

  async function carragarUsuario() {
    try {
      setCarregando(true);

      const dados = await buscarUsuario();

      setUsuario(dados.results || dados);
    } catch (error) {
      console.log('Erro ao buscar personagens ', error);
    } finally {
      setCarregando(false);
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Consulta de personagem</Text>
      <Text style={styles.subtitulo}>Consulte na listas de personagem</Text>

      <TextInput
        style={styles.inputPesquisa}
        placeholder="Digite o nome do personagem"
        value={pesquisa}
        onChangeText={setPesquisa}
      />

      <FlatList
        data={personagensFiltrados}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.cardUsuario}
            onPress={() => setUsuarioSelecionado(item)}>
            <Text style={styles.nomeUsuario}>{item.name}</Text>

            <Text style={styles.textclique}>
              Toque para visualizar informações do personagem
            </Text>
          </TouchableOpacity>
        )}
        ListEmptyComponent={
          <Text style={styles.textoVazio}>Nenhum personagem encontrado.</Text>
        }
      />

      {usuarioSelecionado && (
        <View style={styles.card}>
          <Text style={styles.tituloCard}>Personagem:</Text>
          <Text>Nome: {usuarioSelecionado.name}</Text>
          <Text>Status: {usuarioSelecionado.status}</Text>
          <Text>Specie: {usuarioSelecionado.species}</Text>
          <Text>Genero: {usuarioSelecionado.gender}</Text>
          <Image
            source={{ uri: usuarioSelecionado.image }}
            style={{ width: 150, height: 150 }}
          />
        </View>
      )}
    </View>
  );
}
