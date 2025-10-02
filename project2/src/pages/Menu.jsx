import AppNavbar from '../components/AppNavbar.jsx';
import MenuTable from "../components/MenuTable.jsx";
import {useState} from "react";



const Menu = () => {

    const[menuItems, setMenuItems] = useState([
        {id: 1, image: <img src="src/assets/images/beanbowl.PNG" alt="beanbowl" width="75" height="75"></img>, name: "Bean Bowl", description: "Bowl of beans", price: "$24.99"},
        {id: 2, image: <img src="src/assets/images/beanmash.png" alt="beanmash" width="75" height="75"></img>, name: "Bean Mash", description: "Mashed beans", price: "$11.99"},
        {id: 3, image: <img src="src/assets/images/curds.png" alt="Beancurds" width="75" height="75"></img>, name: "Bean Curds", description: "Curds but with bean filling", price: "$9.99"},
        {id: 4, image: <img src="src/assets/images/Jambalaya.PNG" alt="Jambalaya" width="75" height="75"></img>, name: "Jambalaya", description: "Ohhh yeah", price: "$22.99"},
        {id: 5, image: <img src="src/assets/images/beancan.PNG" alt="beancan" width="75" height="75"></img>, name: "Bean Can", description: "Can of beans", price: "$5.99"},
    ]);

    const handleMenuUpdate = (updateMenuItems) => {
        setMenuItems(updateMenuItems)
    };



    return (
        <div>
            <div>
                <AppNavbar />
            </div>
            <div>
                <MenuTable items={menuItems} onUpdateMenu={handleMenuUpdate}/>
            </div>


        </div>

        )

}

export default Menu;
