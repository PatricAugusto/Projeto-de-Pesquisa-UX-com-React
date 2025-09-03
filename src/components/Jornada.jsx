import styled from 'styled-components';

// 1. Componente estilizado para a seção de jornada
const JornadaSection = styled.section`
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

// 3. Componente estilizado para o contêiner do mapa de jornada
const MapaJornada = styled.div`
  display: flex;
  flex-direction: column;
  overflow-x: auto; /* Permite rolagem horizontal em telas menores */
  padding-bottom: 1rem;
`;

// 4. Contêiner para as colunas do mapa
const FasesContainer = styled.div`
  display: flex;
  min-width: 900px; /* Garante que o conteúdo não fique muito espremido */
  border: 1px solid #ccc;
  border-radius: 8px;
`;

// 5. Componente para cada fase da jornada
const FaseCard = styled.div`
  flex: 1;
  padding: 1.5rem;
  border-right: 1px solid #ccc;

  &:last-child {
    border-right: none;
  }
`;

// 6. Componente para o cabeçalho da fase
const FaseTitulo = styled.h3`
  font-size: 1.5rem;
  text-align: center;
  color: #61dafb;
  margin-bottom: 1rem;
`;

// 7. Componente para o conteúdo de cada fase
const FaseConteudo = styled.p`
  font-size: 1rem;
  line-height: 1.5;
`;

// 8. O componente principal
const Jornada = () => {
  return (
    <JornadaSection id="jornada">
      <Titulo>Mapa da Jornada do Usuário</Titulo>
      <MapaJornada>
        <FasesContainer>
          {/* Fase 1 */}
          <FaseCard>
            <FaseTitulo>Descoberta</FaseTitulo>
            <FaseConteudo>
              **Ações:** O usuário busca uma solução para um problema específico online.<br /><br />
              **Sentimentos:** Confuso e sobrecarregado com muitas opções.<br /><br />
              **Oportunidades:** Melhorar o SEO e a clareza da proposta de valor no site.
            </FaseConteudo>
          </FaseCard>

          {/* Fase 2 */}
          <FaseCard>
            <FaseTitulo>Consideração</FaseTitulo>
            <FaseConteudo>
              **Ações:** O usuário avalia o produto, lendo reviews e comparando funcionalidades.<br /><br />
              **Sentimentos:** Cético, buscando prova social e confiabilidade.<br /><br />
              **Oportunidades:** Destacar depoimentos de clientes e estudos de caso de forma proeminente.
            </FaseConteudo>
          </FaseCard>

          {/* Fase 3 */}
          <FaseCard>
            <FaseTitulo>Uso</FaseTitulo>
            <FaseConteudo>
              **Ações:** O usuário utiliza o produto para atingir seu objetivo.<br /><br />
              **Sentimentos:** Frustrado com a interface confusa.<br /><br />
              **Oportunidades:** Simplificar a navegação e melhorar a organização das informações.
            </FaseConteudo>
          </FaseCard>
        </FasesContainer>
      </MapaJornada>
    </JornadaSection>
  );
};

export default Jornada;