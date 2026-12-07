import Navigation from "./Components/Navigation";
import MovieList from "./Components/MovieList";
import moviesData from "./Data/Data";
import AddMovie from "./Components/AddMovie";

function App() {
  return (
    <div>
      <Navigation />
      <AddMovie/> 
      <MovieList movies={moviesData} />
    </div>
  );
}

export default App;
