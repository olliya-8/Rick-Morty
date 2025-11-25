import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';

const CardDetail = () => {
  let { id } = useParams();

  const [fetchedData, updateFetchedData] = useState(null);

  let api = `https://rickandmortyapi.com/api/character/${id}`;

  useEffect(() => {
    (async () => {
      let data = await fetch(api).then((res) => res.json());
      updateFetchedData(data);
    })();
  }, [api]);

  if (!fetchedData) {
    return <div className="text-center mt-5">Loading...</div>;
  }

  const { name, gender, image, species, origin, location, status, type } = fetchedData;

  return (
    <div className="container d-flex justify-content-center">
      <div className="d-flex flex-column gap-3">
        <h1 className="text-center">{name}</h1>
        <img src={image} alt={name} className="img-fluid" />

        {(() => {
          if (status === "Dead") {
            return <div className="badge bg-danger fs-5">{status}</div>;
          }
          if (status === "Alive") {
            return <div className="badge bg-success fs-5">{status}</div>;
          }
          return <div className="badge bg-secondary fs-5">{status}</div>;
        })()}
        <div className="content">
          <div className="">
            <span className="fw-bold">Gender:</span>
            {gender}
            </div> 
            <div className="">
            <span className="fw-bold">Specis:</span>
            {species}
            </div> 
            <div className="">
            <span className="fw-bold">Type:</span>
            {type ===""? "unknown" :type }
            </div> 
            <div className="">
            <span className="fw-bold">Location:</span>
            {location?.name}
            </div> 
            <div className="">
            <span className="fw-bold">Origin:</span>
            {origin?.name}
            </div> 

        </div>
      </div>
    </div>
  );
};

export default CardDetail;
