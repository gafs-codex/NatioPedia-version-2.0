import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";

function CountryDetail() {
    const { countryName } = useParams();
    const [summary, setSummary] = useState("");
    const [history, setHistory] = useState("");
    const [culture, setCulture] = useState("")
    const [country, setCountry] = useState(null)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        const url = `https://en.wikipedia.org/api/rest_v1/page/summary/${countryName}`;
        fetch(url)
            .then(response => response.json())
            .then(data => setSummary(data.extract))
    }, [countryName])


    useEffect(() => {
        const url = `https://restcountries.com/v3.1/name/${countryName}?fields=name,flags,region,subregion,population,capital,cca3,currencies,timezones,latlng,area,languages`;
        fetch(url)
            .then(response => response.json())
            .then(data => {
                setCountry(data[0])
                setLoading(false)
            })


        const history_url = `https://en.wikipedia.org/api/rest_v1/page/summary/History_of_${countryName}`;
        fetch(history_url)
            .then(response => response.json())
            .then(data => setHistory(data.extract))

        const culture_url = `https://en.wikipedia.org/api/rest_v1/page/summary/Culture_of_${countryName}`;
        fetch(culture_url)
            .then(response => response.json())
            .then(data => setCulture(data.extract))
    }, [countryName])


    if (loading) return <p>Loading...</p>

    return (
        <div className="detail-box">
            <header className="detail-header">
                <div className="detail-info">
                    <span className="region">FOLIO {country.cca3} - {country.region} / {country.subregion}</span>
                    <h1>{countryName}</h1>
                    <p>{country.name.official ? country.name.official : "N/A"}</p>
                </div>

                <div className="image-info">
                    <img src={country.flags.png} alt={countryName} />
                </div>
            </header>


            <section className="section">
                <div>
                    <h6>CAPITAL</h6>
                    <p>{country.capital?.[0] || "N/A"}</p>
                </div>

                <div>
                    <h6>POPULATION</h6>
                    <p>{country.population.toLocaleString()}</p>
                </div>

                <div>
                    <h6>AREA</h6>
                    <p>  {country.area ? country.area.toLocaleString() : "NA"} km²</p>
                </div>

                <div>
                    <h6>REGION</h6>
                    <p>{country.subregion}</p>
                </div>

                <div>
                    <h6>LANGUAGES</h6>
                    {country.languages ? Object.values(country.languages)[0] : "N/A"}
                </div>

                <div>
                    <h6>CURRENCY</h6>
                    <p>{country.currencies ? Object.values(country.currencies)[0].name : "NA"}</p>
                </div>

                <div>
                    <h6>COORDINATES</h6>
                    <p>
                        {country.latlng[0]}° , {country.latlng[1]}°
                    </p>
                </div>

                <div>
                    <h6>TIMEZONE</h6>
                    <p>{country.timezones[0]}</p>
                </div>

            </section>


            <article className="chapter-one">
                <div className="title">
                    <h2>History and culture</h2>
                </div>

                <div className="content">
                    <p className="history">{history}</p>
                    <p className="summary">{summary}</p>
                    <p className="culture">{culture}</p>
                </div>
            </article>
        </div>
    )
}
export default CountryDetail;