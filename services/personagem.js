export async function buscarUsuario() {
  try {
    const response = await fetch(`https://rickandmortyapi.com/api/character`);

    if (!response.ok) {
      throw new Error('Erro ao buscar personagem');
    }

    const dados = await response.json();

    return dados;
  } catch (error) {
    throw new Error('ocorreu um erro ao buscar a consulta', error);
  }
}
