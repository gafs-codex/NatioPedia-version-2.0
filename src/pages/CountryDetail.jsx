import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";

function CountryDetail() {
    const { countryName } = useParams();

    const [summary, setSummary] = useState("");
    const [history, setHistory] = useState("");
    const [culture, setCulture] = useState("");
    const [country, setCountry] = useState(null);
    const [loading, setLoading] = useState(true);

    // Wikipedia summary
    useEffect(() => {
        const url = `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(
            countryName
        )}`;

        fetch(url)
            .then((response) => response.json())
            .then((data) => {
                setSummary(data.extract || "");
            })
            .catch((error) => {
                console.error("Error fetching summary:", error);
            });
    }, [countryName]);

    // REST Countries + Wikipedia history/culture
    useEffect(() => {
        const encodedCountryName = encodeURIComponent(countryName);

        const url = `https://api.restcountries.com/countries/v5/names.common/${encodedCountryName}?response_fields=names,codes,flag,region,subregion,population,capital,currencies,timezones,coordinates,area,languages`;

        fetch(url, {
            headers: {
                Authorization: `Bearer ${
                    import.meta.env.VITE_REST_COUNTRIES_API_KEY
                }`,
            },
        })
            .then((response) => {
                if (!response.ok) {
                    throw new Error("Failed to fetch country");
                }

                return response.json();
            })
            .then((data) => {
                const countryData = data.data.objects?.[0];

                setCountry(countryData || null);
                setLoading(false);
            })
            .catch((error) => {
                console.error("Error fetching country:", error);
                setLoading(false);
            });

        const historyUrl = `https://en.wikipedia.org/api/rest_v1/page/summary/History_of_${encodedCountryName}`;

        fetch(historyUrl)
            .then((response) => response.json())
            .then((data) => {
                setHistory(data.extract || "");
            })
            .catch((error) => {
                console.error("Error fetching history:", error);
            });

        const cultureUrl = `https://en.wikipedia.org/api/rest_v1/page/summary/Culture_of_${encodedCountryName}`;

        fetch(cultureUrl)
            .then((response) => response.json())
            .then((data) => {
                setCulture(data.extract || "");
            })
            .catch((error) => {
                console.error("Error fetching culture:", error);
            });
    }, [countryName]);

    if (loading) {
        return <p>Loading...</p>;
    }

    if (!country) {
        return <p>Country not found.</p>;
    }

    return (
        <div className="detail-box">

            <header className="detail-header">

                <div className="detail-info">

                    <span className="region">
                        FOLIO {country.codes?.alpha_3 || "N/A"} -{" "}
                        {country.region || "N/A"} /{" "}
                        {country.subregion || "N/A"}
                    </span>

                    <h1>{country.names?.common || countryName}</h1>

                    <p>
                        {country.names?.official || "N/A"}
                    </p>

                </div>

                <div className="image-info">
                    <img
                        src={
                            country.flag?.png ||
                            country.flag?.svg ||
                            ""
                        }
                        alt={country.names?.common || countryName}
                    />
                </div>

            </header>


            <section className="section">

                <div>
                    <h6>CAPITAL</h6>
                    <p>
                        {country.capital?.[0] || "N/A"}
                    </p>
                </div>


                <div>
                    <h6>POPULATION</h6>
                    <p>
                        {country.population?.toLocaleString() || "N/A"}
                    </p>
                </div>


                <div>
                    <h6>AREA</h6>
                    <p>
                        {country.area
                            ? `${country.area.toLocaleString()} km²`
                            : "N/A"}
                    </p>
                </div>


                <div>
                    <h6>REGION</h6>
                    <p>
                        {country.subregion || "N/A"}
                    </p>
                </div>


                <div>
                    <h6>LANGUAGES</h6>
                    <p>
                        {country.languages
                            ? Object.values(country.languages)
                                .map((language) => language.name)
                                .join(", ")
                            : "N/A"}
                    </p>
                </div>


                <div>
                    <h6>CURRENCY</h6>
                    <p>
                        {country.currencies
                            ? Object.values(country.currencies)
                                .map((currency) => currency.name)
                                .join(", ")
                            : "N/A"}
                    </p>
                </div>


                <div>
                    <h6>COORDINATES</h6>
                    <p>
                        {country.coordinates?.lat != null &&
                        country.coordinates?.lng != null
                            ? `${country.coordinates.lat}° , ${country.coordinates.lng}°`
                            : "N/A"}
                    </p>
                </div>


                <div>
                    <h6>TIMEZONE</h6>
                    <p>
                        {country.timezones?.[0] || "N/A"}
                    </p>
                </div>

            </section>


            <article className="chapter-one">

                <div className="title">
                    <h2>History and culture</h2>
                </div>

                <div className="content">

                    {history && (
                        <p className="history">
                            {history}
                        </p>
                    )}

                    {summary && (
                        <p className="summary">
                            {summary}
                        </p>
                    )}

                    {culture && (
                        <p className="culture">
                            {culture}
                        </p>
                    )}

                </div>

            </article>

        </div>
    );
}

export default CountryDetail;