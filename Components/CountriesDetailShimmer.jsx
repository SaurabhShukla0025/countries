import React from 'react'

import './CountriesDetailShimmer.css'

export default function CountriesDetailShimmer() {
  return (
    <div className="countries-container">

      {Array.from({ length: 10 }).map((el, index) => {

        return < div key={index} className="country-card shimmer-card"></div>
      }
      )
      }



    </div>
  )
}
