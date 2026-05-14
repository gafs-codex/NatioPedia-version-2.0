import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import africaImage from '../assets/africa continent.avif'
import americaImage from '../assets/america.avif'
import asiaImage from '../assets/asia.png'
import europeImage from '../assets/europe.png'

function Collections() {
    const [countries, setCountries] = useState([])

    useEffect(() => {
        fetch("https://restcountries.com/v3.1/all?fields=name,flags,region,subregion,population,capital,cca3,currencies,timezones,latlng")
            .then(response => response.json())
            .then(data => setCountries(data))
    }, [])

    const selectedRegions = [
        { name: "Africa", image: africaImage },
        { name: "Americas", image: americaImage },
        { name: "Asia", image: asiaImage },
        { name: "Europe", image: europeImage }
    ]

    const regionData = selectedRegions.map((region) => {
        return <div key={region.name} className="region-card">
            <img src={region.image} alt="" />
            <div style={{ padding: "20px" }}>
                <h1 className="region-head">{region.name}</h1>
                <Link className="read-link" to={`/collections/${region.name}`}>Explore</Link>
            </div>
        </div>
    })

    return (
        <div className="center">
            <h1 className="collect-header">Regional <br /><span className="semi-head"><i>Collections</i></span></h1>
            <p className="reg-p">Browse the ten most populous nations of each continent, arranged by the Society's curators</p>

            <div className="region-grid">
                {regionData}
            </div>
        </div>
    )
}
export default Collections;