import { cardData } from "./Data";
import { FaStar } from "react-icons/fa";

function Main() {

  // fetch('http:/upskilling-egypt.com:3001/contact',{
  //   method: 'post',
  //   headers: {"content-type": "application/json"},
  //   body: JSON.stringify({Data}),
  // }).then(Response =>Response.json())
  //   .then(Data =>console.log(Data))
  //   .catch((error) =>console.log('Error'));

  return (
    <div className="main">
          <div className="cover"></div>
          <div className="about">
              <h2>About Us</h2>
              <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy</p>
              <div className="img"> </div>

          </div>

          <div className="cut">
            <div className="cut-info">
                <h2>Where</h2>
                <div className="cut-p"><p >Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummyLorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummyLorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummyLorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummyLorem Ipsum is simply dummy text</p></div>
                <button className="cut-btn">Help Me</button>
              </div>
          </div>
          <div className="second-page">
            <div className="page-tiltle">
              <h2>Services</h2>
              <div className="line"></div>
            </div>
            <div className="card-container">
              <div className="card1">
                <div className="card1-img"></div>
                <h2>Lorem Lorem</h2>
               <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the</p>
                <div className="stars"></div>
              </div>
              <div className="card2"> 
                <div className="card2-img"></div>
                <h2>Lorem Lorem</h2>
                <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the</p>

              </div>
              <div className="card3">
                <div className="card1-img"></div>
                <h2>Lorem Lorem</h2>
                <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the</p>
              </div>
  
            </div>
            <button className="cards-btn">Help Me</button>
            



            <div className="last-page">
              <div className="page-tiltle">
                <h2>Testymonials</h2>
                <div className="line"></div>
              </div>

              <div className="user-container">

                <div className="user1">
                  <div className="user1-img"></div>
                  <div className="user1-info">
                    <h2>Courtney Henry</h2>
                    <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into</p>
                    
                  </div>
                </div>

                 <div className="user2">
                  <div className="user1-img"></div>
                  <div className="user1-info">
                    <h2>Courtney Henry</h2>
                    <p>Lorem Ipsum is simply dummy text of the printing typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into</p>
                  </div>
                </div>

                 <div className="user3">
                  <div className="user1-img"></div>
                  <div className="user1-info">
                    <h2>Courtney Henry</h2>
                    <p>Lorem Ipsum is simply dummy text of the printing typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into </p>
                  </div>

                </div>
                 <div className="user4">
                  <div className="user1-img"></div>
                  <div className="user1-info">
                    <h2>Courtney Henry</h2>
                    <p>Lorem Ipsum is simply dummy text of the printing typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into</p>
                  </div>
                </div>


            </div>
            <div className="foot-page">
                <div className="page-tiltle">
                  <h2>Contact Us</h2>
                  <div className="line"></div>
                </div>
                <div className="footpage">
                  <div className="footpage-info">
                    <input type="text" placeholder="Name" />
                    <input type="email" placeholder="Email"/>
                    <input type="number" placeholder="Phone" />
                    <button>Send</button>
                  </div>
                  <div className="connect-info">
                    <p>@ upskiling@gmail.com</p>
                    <p>@ +201154932137</p>
                   <div class="clear"></div>
                  </div>
                </div>
               
                <div className="colored"></div>

            </div>
          </div>
          </div>
    </div> 
      
    
    
  );
}

export default Main;
