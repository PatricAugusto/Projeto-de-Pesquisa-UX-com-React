import styled from 'styled-components';

// 1. Componente estilizado para a seção de personas
const PersonasSection = styled.section`
  padding: 4rem 2rem;
  background-color: #f9f9f9;
  color: #333;
  text-align: center;
`;

// 2. Componente estilizado para o título
const Titulo = styled.h2`
  font-size: 2.5rem;
  margin-bottom: 2rem;
`;

// 3. Componente estilizado para o contêiner de cada persona
const PersonaContainer = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 2rem;
`;

// 4. Componente estilizado para o card individual da persona
const PersonaCard = styled.div`
  background-color: white;
  border-radius: 10px;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
  padding: 2rem;
  width: 100%;
  max-width: 400px;
  text-align: left;
`;

// 5. Componente para a imagem da persona
const PersonaImagem = styled.img`
  width: 120px;
  height: 120px;
  border-radius: 50%;
  object-fit: cover;
  margin-bottom: 1rem;
`;

// 6. Componente para o nome e idade da persona
const PersonaNome = styled.h3`
  font-size: 1.8rem;
  color: #61dafb;
  margin-bottom: 0.5rem;
`;

// 7. Componente para os dados da persona (demografia, objetivos, etc.)
const PersonaDados = styled.p`
  font-size: 1rem;
  line-height: 1.5;
  margin-top: 0.5rem;
  strong {
    color: #333;
  }
`;

// 8. O componente principal
const Personas = () => {
  return (
    <PersonasSection id="personas">
      <Titulo>Personas de Usuários</Titulo>
      <PersonaContainer>
        {/* Card da Persona 1 */}
        <PersonaCard>
          <PersonaImagem src="https://via.placeholder.com/120" alt="Foto de João Silva" />
          <PersonaNome>João Silva, 28 anos</PersonaNome>
          <PersonaDados>
            <strong>Profissão:</strong> Desenvolvedor de Software<br />
            <strong>Objetivo:</strong> Encontrar informações técnicas de forma rápida e eficiente para resolver problemas no trabalho.<br />
            <strong>Frustração:</strong> Perde muito tempo navegando em sites com layout confuso e documentação desatualizada.
          </PersonaDados>
        </PersonaCard>

        {/* Card da Persona 2 */}
        <PersonaCard>
          <PersonaImagem src="https://via.placeholder.com/120" alt="Foto de Maria Souza" />
          <PersonaNome>Maria Souza, 35 anos</PersonaNome>
          <PersonaDados>
            <strong>Profissão:</strong> Gerente de Projetos<br />
            <strong>Objetivo:</strong> Acompanhar o progresso de múltiplas tarefas e comunicar-se com sua equipe de forma centralizada.<br />
            <strong>Frustração:</strong> Ferramentas complexas que exigem muito tempo para aprender e não se integram bem umas com as outras.
          </PersonaDados>
        </PersonaCard>
      </PersonaContainer>
    </PersonasSection>
  );
};

export default Personas;