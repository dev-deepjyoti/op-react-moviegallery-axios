import React from "react";

export default function Card(prop) {
  const preventContextMenu = (e) => {
    e.preventDefault();
  };

  const { Poster, Title, Type, Year, imdbID } = prop.movieData;

  return (
    <div className="my-3">
      <div className="card" style={{ width: "18rem" }}>
        <img
          height={350}
          src={Poster}
          className="card-img-top"
          alt={imdbID}
          onContextMenu={preventContextMenu}
          draggable="false"
        />
        <div className="card-body" style={{ width: "350px" }}>
          <p className="card-text">
            Category:&nbsp;
            {Type}
            <br></br>Title:&nbsp;
            {Title}
            <br></br> Release Date:&nbsp;
            {Year}
          </p>
          {/* <div>
            <button className="btn btn-sm btn-dark px-5">Watch Now</button>
          </div> */}
        </div>
      </div>
    </div>
  );
}
