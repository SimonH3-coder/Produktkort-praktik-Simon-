import {NavLink} from "react-router";
import { useState } from "react";
export function Navbar() {
    const [NavbarOpen, setNavbarOpen] = useState(false);
    const LinkClassName = ({ isActive}) =>
    [
         "relative px-2 py-2 text-sm font-medium transition-colors duration-200",
        "text-[#202020] hover:text-[#C52525]",
        isActive ? "text-[#C52525] after:absolute after:left-0 after:-bottom-1 after:h-0.5 after:w-full after:bg-[#C52525]":"", 
    ]. join(" ");
    return (
        <header>
            <div>
                <h1>Produkter uden og med centersæt</h1>
                <nav>
                <NavLink to="/produkt1" className={LinkClassName}>DC Mini Bike</NavLink>
                <NavLink to="/produkt2" className={LinkClassName}>DC Super Flex</NavLink>
                <NavLink to="/produkt3" className={LinkClassName}>DC Maxi Flex</NavLink>

                </nav>
            </div>
          
            
        </header>

    )
}