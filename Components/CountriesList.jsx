import React ,{useEffect, useState} from 'react'

//import countriesData from '../countriesData'
import CountryCard from './CountryCard'
import countryData from '../countriesData'


import CountriesDetailShimmer from './CountriesDetailShimmer';


export default function CountriesList({ query }) {

console.log("countryData in countriesList",countryData)
  const [countriesData, setCountriesData] = useState([])
  

  useEffect(() => {
    fetch('https://restcountries.com/v3.1/all')
      .then((res) => res.json())
      .then((data) => {
        if(data.status==400){
          setCountriesData(countryData);
           return;
          }
        setCountriesData(data)       
        
      }).catch(()=>{ setCountriesData(countryData)})
  }, [])




   if(countriesData.length  === 0){   // SHIMMER LOADING SCREEN
     return <CountriesDetailShimmer />
  }

  return (
    <>
      <div className="countries-container">

        {
           // FILTERING BASED ON SEARCH QUERY
          countriesData
          .filter((country) =>   
            country.name.common.toLowerCase().includes(query) || country.region.toLowerCase().includes(query) 
          )
            .map((country) => {
              return (
                <CountryCard
                  key={country.name.common}
                  name={country.name.common}
                  flag={country.flags.png}
                  population={country.population}
                  region={country.region}
                  capital={country.capital?.[0]}
                  data={country}
                />
              )
            }
            )
        }


      </div>
    </>
  )
}
