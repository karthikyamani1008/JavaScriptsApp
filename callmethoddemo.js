//call method
const movieInfo = {
    moviedetails: function(rating, review) {
        return this.heroname + " " + this.villianname + " " + rating + " " + review;
    }

}
const bahubali = {
    heroname: "prabhas",
    villianname: "rana"
}
console.log(movieInfo.moviedetails.call(bahubali, 4.5, "goodmovie"));