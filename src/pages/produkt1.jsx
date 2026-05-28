import check from '../assets/check.svg'
import deleteIcon from '../assets/delete.svg'

export function Produkt1() {
return (
    <div>
        <h2 className="underline"> DC Mini Bike </h2>
     <h3> Skrues, passer og anvendes med:</h3>

        <ul>
            <h4> DC Mini Bike</h4>
            <li> 50-75MM </li>
            <img  src={check} alt="check information" className="h-6 w-6 filter" style={{ filter: 'invert(45%) sepia(80%) saturate(600%) hue-rotate(80deg) brightness(95%) contrast(90%)' }} />
            <li> 75-150MM </li>
            <img src={deleteIcon} alt="delete information" className="h-6 w-6 filter" style={{ filter: 'invert(35%) sepia(95%) saturate(600%) hue-rotate(345deg) brightness(95%) contrast(100%)' }} />
            <li> 2"-3"</li>
            <img src={check} alt="check information" className="h-6 w-6 filter" style={{ filter: 'invert(45%) sepia(80%) saturate(600%) hue-rotate(80deg) brightness(95%) contrast(90%)' }} />
            <li>Går igennem 45° knæk i et 50 MM foret rør</li>
            <img src={check} alt="check information" className="h-6 w-6 filter" style={{ filter: 'invert(45%) sepia(80%) saturate(600%) hue-rotate(80deg) brightness(95%) contrast(90%)' }} />
            <li> Går igennem 90° knæk i et 75 MM foret rør </li>
            <img src={check} alt="check information" className="h-6 w-6 filter" style={{ filter: 'invert(45%) sepia(80%) saturate(600%) hue-rotate(80deg) brightness(95%) contrast(90%)' }} />
            <li> Går igennem 90°knæk i et 110 MM foret rør </li>
            <img src={deleteIcon} alt="delete information" className="h-6 w-6 filter" style={{ filter: 'invert(35%) sepia(95%) saturate(600%) hue-rotate(345deg) brightness(95%) contrast(100%)' }} />
            <li>Produkt 1 med centersæt</li>
        </ul>
        
    </div>
)
}