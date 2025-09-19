import React, { useState } from 'react';
import './Coutry.css';
const Country = ({ country, handelVisitedCoutries, handelFlags }) => {
  const [visited, setVisited] = useState(false);

  const handelVisited = () => {
    setVisited(visited ? false : true);
    handelVisitedCoutries(country);
  };
  return (
    <div className={`Country ${visited ? 'country_visited' : 'country-not visite'}`}>
      <img src={country.flags.flags.png} alt={country.flags.flags.alt} />
      <div className="country_info">
        <h3> Flag: {country.name.common} </h3>
        <p>Population: {country.population.population}</p>
        <p>
          Area: {country.area.area} {country.area.area > 30000 ? 'Big Country' : 'Small Country'}
        </p>
        <button onClick={handelVisited}>{visited ? 'Visited' : 'Not Visited'}</button>
        <button onClick={()=>{handelFlags(country.flags.flags.png)}}>Country Flags: </button>
      </div>
    </div>
  );
};

export default Country;
