import styled from 'styled-components';

// 1. Componente estilizado para o rodapé
const FooterContainer = styled.footer`
  background-color: #282c34;
  color: white;
  text-align: center;
  padding: 1.5rem 0;
  font-size: 1rem;
  border-top: 1px solid #444;
`;

// 2. O componente principal
const Footer = () => {
  return (
    <FooterContainer>
      <p>&copy; 2024 Portfólio de Pesquisa UX. Todos os direitos reservados.</p>
    </FooterContainer>
  );
};

export default Footer;