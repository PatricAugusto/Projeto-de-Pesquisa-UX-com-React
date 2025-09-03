import styled from 'styled-components';

// 1. Componente estilizado para a seção de pesquisa
const PesquisaSection = styled.section`
  padding: 4rem 2rem;
  background-color: white;
  color: #333;
`;

// 2. Componente estilizado para o título
const Titulo = styled.h2`
  text-align: center;
  font-size: 2.5rem;
  margin-bottom: 2rem;
`;

// 3. Componente estilizado para os subtítulos
const Subtitulo = styled.h3`
  font-size: 1.8rem;
  color: #61dafb;
  margin-top: 3rem;
  margin-bottom: 1rem;
`;

// 4. Componente estilizado para o parágrafo
const Paragrafo = styled.p`
  font-size: 1.1rem;
  line-height: 1.6;
  max-width: 900px;
  margin: 0 auto;
`;

// 5. Componente estilizado para listas de pontos importantes
const Lista = styled.ul`
  font-size: 1.1rem;
  line-height: 1.6;
  max-width: 900px;
  margin: 1.5rem auto;
  list-style-type: disc;
  padding-left: 20px;
`;

// 6. Componente principal da Pesquisa
const Pesquisa = () => {
  return (
    <PesquisaSection id="pesquisa">
      <Titulo>Pesquisa de Usuários</Titulo>

      <Subtitulo>Plano de Pesquisa</Subtitulo>
      <Paragrafo>
        O objetivo da pesquisa era identificar as principais dificuldades e
        oportunidades relacionadas ao uso de [Nome do Produto/Serviço]. Nosso
        plano foi dividido em três fases:
      </Paragrafo>
      <Lista>
        <li>Definição dos objetivos e público-alvo.</li>
        <li>Criação de um roteiro para as entrevistas.</li>
        <li>Realização de entrevistas em profundidade com 5 usuários.</li>
      </Lista>

      <Subtitulo>Resultados das Entrevistas</Subtitulo>
      <Paragrafo>
        Após a realização das entrevistas, organizamos os dados através de
        **mapeamento de afinidades**. Identificamos os seguintes pontos
        chave recorrentes:
      </Paragrafo>
      <Lista>
        <li>Dificuldade em encontrar informações específicas.</li>
        <li>O processo de [Tarefa específica] é confuso e longo.</li>
        <li>Os usuários valorizam a simplicidade e a eficiência.</li>
        <li>Falta de suporte claro para dúvidas comuns.</li>
      </Lista>
    </PesquisaSection>
  );
};

export default Pesquisa;