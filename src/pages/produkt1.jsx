import check from '../assets/check.svg'
import deleteIcon from '../assets/delete.svg'

export function Produkt1() {
return (
    <div>
        <h1>Produkter uden og med centersæt</h1>
        <h2 className="underline"> DC Mini Bike </h2>
    
        <ul>
            <li> Skrues, passer og anvendes med:</li>
            <img src={check} alt="check information" />
            <li> 50-75MM </li>
            <img src={check} alt="check information" />
            <li> 75-150MM </li>
            <img src={deleteIcon} alt="delete information" />
            <li> 2"-3"</li>
            <li>Går igennem 45° knæk i et 50 MM foret rør</li>
            <img src={check} alt="check information" />
            <li> Går igennem 90° knæk i et 75 MM foret rør </li>
            <img src={check} alt="check information" />
            <li> Går igennem 90°knæk i et 110 MM foret rør </li>
            <img src={deleteIcon} alt="delete information" />
            
            <li>Produkt 1 med centersæt</li>
        </ul>
        
    </div>
)
}