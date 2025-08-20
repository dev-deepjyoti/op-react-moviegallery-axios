import React, { useState, useEffect } from "react";
import Card from "../components/Card";
import { getMovie } from "../services/api/movieEndPoint";

export default function Movie(prop) {
  const [data, setData] = useState([]);

  //   const API =
  //     "https://www.omdbapi.com/?i=tt3896198&apikey=1c12799f&s=titanic&page=1";

  const getMovieData = async () => {
    try {
      //   const res = await axios.get(API);
      //fetching data from api
      const res = await getMovie();

      //setting useState
      setData(res.data.Search);
      console.log("APIData:", res.data.Search);
    } catch (error) {
      alert("Error:", `${error.message} - ${error.response.data.Error}`);
    }
  };

  useEffect(() => {
    getMovieData();
  }, []);

  return (
    <>
      <div className="container my-3">
        <h4 className="text-center">{prop.header}</h4>
        <div className="row">
          {data.map((item) => {
            return (
              <div className="col-md-4" key={item.imdbID}>
                <Card movieData={item} />
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
}
