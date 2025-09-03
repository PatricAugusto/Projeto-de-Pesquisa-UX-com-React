import styled from 'styled-components';

// 1. Componente estilizado para o cabeçalho
const HeaderContainer = styled.header`
  background-color: #282c34;
  color: white;
  padding: 1rem 2rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
`;

// 2. Componente estilizado para o título
const Titulo = styled.h1`
  margin: 0;
  font-size: 1.5rem;
  font-weight: 600;
`;

// 3. Componente estilizado para o link de navegação
const NavLink = styled.a`
  color: white;
  text-decoration: none;
  margin-left: 2rem;
  font-size: 1rem;
  transition: color 0.3s ease;

  &:hover {
    color: #61dafb;
  }
`;

// 4. Componente principal do Header
const Header = () => {
  return (
    <HeaderContainer>
      <Titulo>Portfólio UX Design</Titulo>
      <nav>
        <NavLink href="#intro">Início</NavLink>
        <NavLink href="#pesquisa">Pesquisa</NavLink>
        <NavLink href="#personas">Personas</NavLink>
        <NavLink href="#jornada">Jornada</NavLink>
      </nav>
    </HeaderContainer>
  );
};

export default Header;