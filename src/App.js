import {Switch, Route, Redirect} from 'react-router-dom'

import Navbar from './components/Navbar'
import PopularMovies from './pages/PopularMovies'
import TopRatedMovies from './pages/TopRatedMovies'
import UpcomingMovies from './pages/UpcomingMovies'
import SearchMovies from './pages/SearchMovies'
import SingleMovieDetails from './pages/SingleMovieDetails'

const App = () => (
  <>
    <Navbar />
    <Switch>
      <Route exact path="/" component={PopularMovies} />
      <Route exact path="/top-rated" component={TopRatedMovies} />
      <Route exact path="/upcoming" component={UpcomingMovies} />
      <Route exact path="/search/:query" component={SearchMovies} />
      <Route exact path="/movie/:id" component={SingleMovieDetails} />
      <Redirect to="/" />
    </Switch>
  </>
)

export default App
