import styled from 'styled-components';

// 1. Componente estilizado para a seção de introdução
const IntroSection = styled.section`
  padding: 4rem 2rem;
  text-align: center;
  background-color: #f9f9f9;
  color: #333;
`;

// 2. Componente estilizado para o título
const Titulo = styled.h2`
  font-size: 2.5rem;
  margin-bottom: 1rem;
`;

// 3. Componente estilizado para o parágrafo
const Paragrafo = styled.p`
  font-size: 1.2rem;
  max-width: 800px;
  margin: 0 auto;
  line-height: 1.6;
`;

// 4. Componente principal da Intro
const Intro = () => {
  return (
    <IntroSection id="intro">
      <Titulo>Apresentação do Projeto de Pesquisa UX</Titulo>
      <Paragrafo>
        Neste portfólio, demonstramos o processo completo de uma pesquisa de
        UX, desde o planejamento e as entrevistas com usuários até a criação
        de personas e mapas de jornada. Nosso objetivo é ilustrar como o
        entendimento aprofundado do usuário pode guiar a criação de soluções
        reais e centradas em suas necessidades.
      </Paragrafo>
    </IntroSection>
  );
};

export default Intro;