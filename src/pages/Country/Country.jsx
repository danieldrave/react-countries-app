import { useParams } from "react-router"
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";

import './Country.scss';
import Page from "../../components/Page/Page";

export default function Country () {
  const id = useParams().id;
  const [data, setData] = useState(null);
  const flags = useSelector(state => state.flags);

  const getCountryData = async countryId => {
    const response = await fetch(`https://countriesnow.space/api/v0.1/countries/population`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ country: countryId })
    });
    const { data } = await response.json();
    setData(data);
  };

  useEffect(() => { getCountryData(id); }, [id]);

  return (
    <Page>
      {data ? (
        <div className="country-data">
          <h2>{data.country} {flags.find(flag => flag.iso3 === data.code)?.unicodeFlag}</h2>
          <table>
            <thead>
              <tr>
                <th>Year</th>
                <th>Population</th>
              </tr>
            </thead>
            <tbody>
              {data.populationCounts
                .sort((a, b) => b.year - a.year)
                .map(entry => (
                <tr key={entry.year}>
                  <td>{entry.year}</td>
                  <td>{entry.value.toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <p>Loading...</p>
      )}
    </Page>
  )
}