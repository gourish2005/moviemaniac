import fire from  './assets/fire.png'
import "./style.css"
import Moviecard from './moviecard.jsx'
import { useEffect, useState  } from 'react'
import Filter from './filter.jsx'
import lodash from 'lodash'


function Movielist(){
    const[movies,setmovies]=useState([])
    const[filteredMovies,setFilteredMovies]=useState([])
    const[minRating,setMinRating]=useState(0)
    const[sort,setSort]=useState({by:"default",
        order:"asc"}
    )
    useEffect(( )=>{
        fetchMovies();},[]);

        useEffect(()=> {
            if(sort.by!=="default"){
                const sortedMovies =lodash.orderBy(filteredMovies,[sort.by],[sort.order])
                setFilteredMovies(sortedMovies)
            }
        
        },[sort])

    const fetchMovies=async()=>{
        const response=await fetch("https://api.themoviedb.org/3/movie/popular?api_key=7bdd7e59e140296ad84a7a7f51b10d89")
        const data=await response.json()
       setmovies(data.results)
       setFilteredMovies(data.results)
    }
    
    const handleFilter=(rate)=>{
        if(rate === minRating){
            setMinRating(0)
            setFilteredMovies(movies)
        }
        else{
            setMinRating(rate);
            const filtered=movies.filter((movie)=>movie.vote_average>=rate);
            setFilteredMovies(filtered);
        }
    }
    const handleSort=(e)=>{
        const{name,value}=e.target;
        setSort(prev =>({...prev,[name]:value}))

    }
    console.log(sort)




    return(
       <section className="movie_list">
        <header className="movielist_header">
        <h2 className="movielist_heading">Popular <img src={fire} alt="" className="navbar_emoji" /></h2>
        
        <div className="movielist_fs">
            <Filter minRating={minRating} onRatingClick={handleFilter}  />

            <select name="by" id="" className="movie_sorting" onChange={handleSort} value={sort.by}>
                <option value="default" className="sorting_opt">Sortby</option>
              <option value="release_date" className="sorting_opt">Date</option>
              <option value="vote_average" className="sorting_opt">Rating</option>
            </select>

              <select name="order" id="" className="movie_sorting" onChange={handleSort} value={sort.order}>
                <option value="asc" className="sorting_opt">Ascending</option>
              <option value="desc" className="sorting_opt">Descending</option>
              
            </select>
        </div>

        </header>
        <div className="movie_cards">
            {
                filteredMovies.map((movie)=>(<Moviecard key={movie.id} movie={movie} />)
            )}
        </div>

       </section>
    )
}

export default Movielist;