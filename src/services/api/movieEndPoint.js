import axios from "axios";

const apiUrl = axios.create({
  baseURL: "https://www.omdbapi.com/",
  //  "https://www.omdbapi.com/?i=tt3896198&apikey=1c12799f&s=titanic&page=1";
});

export const getMovie = () => {
  return apiUrl.get("?i=tt3896198&apikey=1c12799f&page=1&s=titanic");
};
