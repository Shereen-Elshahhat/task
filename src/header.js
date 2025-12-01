import { FaTruckArrowRight } from "react-icons/fa6";
function Header() {

  return (
    <div className="header">
            <div className="cut-div"></div>
            <div className="div1">
                <nav className="logo">
                    
                    <div className="logo-name">
                        {/* <a href="#"><FaTruckArrowRight /></a> */}
                        <h2>Round Rock</h2>
                        <h3>Trush Hauling</h3>
                    </div>
                </nav>

                <div className="info">
                    <button className="btn-1">Experts</button>
                    <h2>Lorem</h2>
                    <h3>Lorem lorem</h3>
                    <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy t</p>
                    <button className="h-btn">Help Me</button>
                </div>
            </div>
        </div>
   
  );
}

export default Header;
