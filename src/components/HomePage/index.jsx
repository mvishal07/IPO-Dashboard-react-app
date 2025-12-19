import { ipoList } from "../ipoList";
import { useNavigate } from "react-router-dom";
import "./index.css";
function HomePage() {
  const navigate = useNavigate();
 
  const handelOnclick = (id) => {
    console.log("Clicked IPO ID:", id);
    navigate(`/detail/${id}`)
    
  }

  return (
    <div className="home-container">
      
        <div className="ipocard" >

          <table className="ipo-table">
            <tbody>
             <tr>
              <th>Company/Issue date</th>
              <th>Issue Size</th>
              <th>Price range</th>
              <th>Min invest/qty</th>
             </tr>
              {ipoList.map((eachIpo) => (
                <tr key={eachIpo.id} className="ipo-row" onClick={()=>handelOnclick(eachIpo.id)}>
                  <td className="company-data">
                    <div className="logo-container">
                      <img
                        src={eachIpo.logo}
                        alt={eachIpo.name}
                        className="company-logo"
                      />
                    </div>
                    <div className="company-details">
                         <h3 className="company-name">{eachIpo.name}</h3>
                    <p className="issue-date">{eachIpo.dates}</p>
                      </div>
                 
                  </td>
                  <td>
                    <p className="issue-size">{eachIpo.issueSize}</p>
                  </td>
                  <td>
                    <p className="price-range">{eachIpo.priceRange}</p>
                  </td>
                  <td>
                    <p className="min-invest-qty">{eachIpo.minInvestment}</p>
                    <p className="lots">{eachIpo.lots}</p>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

        </div>
 
    </div>
  );
}
export default HomePage;
