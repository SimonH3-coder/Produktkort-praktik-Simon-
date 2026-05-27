import check from '../assets/check.svg'
import deleteIcon from '../assets/delete.svg'

export function Produkt2() {
return (
    <div>
        <h2 className="underline">DC Super Flex</h2>
        
        <ul>
            <h4>DC Super Flex (unden centersæt) </h4>
            <li> Skrues, passer og anvendes med:</li>
            <li> 75-150MM</li>
            <img src={check} alt="check information" />
            <li> 3"-6"</li>
            <img src={check} alt="check information" />
            <li>Går igennem 90° knæk i et 110 MM foret rør</li>
            <img src={check} alt="check information" />

        </ul>
        <ul>
            <h4>DC Super Flex med div centersæt:</h4>
            <li> Skrues, passer og anvendes med:</li>
            <li>75-250MM</li>
            <img src={check} alt="check information" />
            <li> 3"-10"</li>
            <img src={check} alt="check information" />
            <li>Går igennem 90° knæk i et 110 MM foret rør</li>
            <img src={ deleteIcon} alt="delete information" />
        </ul>
        <ul>
            <h4>050716 (Mindske friktion) Horisontal rør uden børster</h4>
            <li> Skrues, passer og anvendes med:</li>
            <li>75-150MM</li>
            <img src={check} alt="check information" />
            <li> 3"-6"</li>
            <img src={check} alt="check information" />
            <li>Går igennem 90° knæk i et 110 MM foret rør</li>
            <img src={check} alt="check information" />
        </ul>
        <ul>
            <h4>050716 (Center placering) Vertikal rør med børster</h4>
            <li> Skrues, passer og anvendes med:</li>
            <li>75-150MM</li>
            <img src={check} alt="check information" />
            <li> 3"-6"</li>
            <img src={check} alt="check information" />
            <li>Går igennem 90° knæk i et 110 MM foret rør</li>
            <img src={check} alt="check information" />
        </ul>
    

    
    </div>



)
}