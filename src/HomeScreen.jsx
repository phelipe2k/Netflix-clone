import './HomeScreen.css';
import Nav from './Nav';
import Banner from './Banner';
import Row from './Row';
import { requests } from './features/tmdb';

function HomeScreen() {
  return (
    <div className="homeScreen">
      <Nav />
      <Banner />

      <Row title="Originais Netflix" fetchUrl={requests.fetchNetflixOriginals} isLargeRow />
      <Row title="Em alta" fetchUrl={requests.fetchTrending} />
      <Row title="Mais bem avaliados" fetchUrl={requests.fetchTopRated} />
      <Row title="Ação" fetchUrl={requests.fetchActionMovies} />
      <Row title="Comédia" fetchUrl={requests.fetchComedyMovies} />
      <Row title="Terror" fetchUrl={requests.fetchHorrorMovies} />
      <Row title="Romance" fetchUrl={requests.fetchRomanceMovies} />
      <Row title="Documentários" fetchUrl={requests.fetchDocumentaries} />
    </div>
  );
}

export default HomeScreen;
