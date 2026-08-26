import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    background: '#ffffff',
    padding: 25,
    justifyContent: 'center',
  },
  titulo: {
    fontSize: 30,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 10,
  },
  subtitulo: {
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 30,
    color: '#555',
  },
  input: {
    borderWidth: 1,
    borderColor: '#999',
    borderRadius: 8,
    padding: 15,
    fontSize: 18,
    marginBottom: 15,
  },
  botao: {
    backgroundColor: '#007bff',
    padding: 16,
    borderRadius: 8,
  },

  textBotao: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
  },

  loading: {
    marginTop: 30,
  },
  card: {
    marginTop: 30,
    backgroundColor: '#f1f1f1',
    padding: 20,
    borderRadius: 10,
  },
  tituloCard: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 15,
  },

  texto: {
    fontSize: 16,
    marginBottom: 8,
  },

  botaoLimpar: {
    backgroundColor: '#555',
    padding: 12,
    borderRadius: 8,
    marginTop: 15,
  },
  cardUsuario: {
    backgroundColor: '#eeeeee',
    padding: 15,
    marginBottom: 10,
    borderRadius: 8,
  },

  nomeUsuario: {
    fontSize: 18,
    marginTop: 5,
    fontWeight: 'bold',
  },

  emailUsuario: {
    fontSize: 15,
    marginTop: 5,
  },
   textoClique: {
    fontSize: 12,
    marginTop: 10,
  },
  imagemPersonagem: {
  width: 150,
  height: 150,
  marginTop: 10,
  borderRadius: 75,
  alignSelf: 'center',
},
inputPesquisa: {
  width: '90%',
  height: 45,
  backgroundColor: '#fff',
  borderWidth: 1,
  borderColor: '#ccc',
  borderRadius: 8,
  paddingHorizontal: 12,
  marginBottom: 15,
},
});

export default styles;
