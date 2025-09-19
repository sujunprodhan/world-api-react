import React, { use, useState } from 'react';
import Country from './Country/Country';

const Countries = ({ countrisePromise }) => {
  const [visitedCountries, setVisitedCountries] = useState([]);
  const [visitedFlags, setVisitedFlags] = useState([]);

  const handelFlags = (flag) => {
   const newVisitedFlags = [...visitedFlags, flag]
   setVisitedFlags(newVisitedFlags)
  };

  const handelVisitedCoutries = (country) => {
    const newVisitedCountries = [...visitedCountries, country];
    setVisitedCountries(newVisitedCountries);
  };

  const countriseData = use(countrisePromise);
  const countrise = countriseData.countries;
  return (
    <div>
      <h1>In the countrise: {countrise.length} </h1>
      <h3>Total Country Visited: {visitedCountries.length} </h3>
      <h3>Total Visited Flag: {visitedFlags.length} </h3>
      <ol>
        {visitedCountries.map((country) => (
          <li key={country.cca3.cca3}>{country.name.common}</li>
        ))}
      </ol>
      <div className='visited_flag'>
       {
         visitedFlags.map((flag, index) => <img key={index} src={flag}></img>)
       }
      </div>
      <div className="contry_container">
        {countrise.map((country) => (
          <Country
            key={country.cca3.cca3}
            country={country}
            handelVisitedCoutries={handelVisitedCoutries}
            handelFlags={handelFlags}
          ></Country>
        ))}
      </div>
    </div>
  );
};

export default Countries;
