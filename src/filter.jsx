function Filter({minRating,onRatingClick}){
    return(
            <ul className="movie_filter">
            <li className={ minRating===8?"moviefilter_item active":"moviefilter_item"} onClick={()=>onRatingClick(8)}>8+ Star</li>
            <li className={ minRating===7?"moviefilter_item active":"moviefilter_item"} onClick={()=>onRatingClick(7)}>7+ Star</li>
            <li className={ minRating===6?"moviefilter_item active":"moviefilter_item"} onClick={()=>onRatingClick(6)}>6+ Star</li></ul>


    )
}
export default Filter;