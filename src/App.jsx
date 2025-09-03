import Header from './components/Header';
import Intro from './components/Intro';
import Pesquisa from './components/Pesquisa';
import Personas from './components/Personas';
import Jornada from './components/Jornada';
import Footer from './components/Footer';
import GlobalStyle from './GlobalStyle';

function App() {
  return (
    <>
      <GlobalStyle />
        <Header />
        <Intro />
        <Pesquisa />
        <Personas />
        <Jornada />
        <Footer />
    </>
  );
}

export default App;
