import star from  './assets/star.png'


function Moviecard({movie}){
    return(
      <a href={`https://www.themoviedb.org/movie/${movie.id}`} target='_blank' className="moviecard"><img src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`} alt=""  className='movie_poster'/>
      <div className="movie_details"><h3 className="movie_heading">{movie.original_title}</h3>
      <div className="movie_date_rate"><p>{movie.release_date}</p>
      <p>{movie.vote_average}<img src={star} alt="" className="cardimg" /></p></div>
      <p className="movie_des">{movie.overview.slice(0,100)+"..."}</p>
      </div>
      
      </a>
    )
}
export default Moviecard;