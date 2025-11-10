import React from 'react';

function Education() {
    return (  
        <div className='container mt-5'>
            <div className='row p-5'>
                
                 <div className='col-6 '>
                  <img src='media\images\education.svg' alt ='ecosystem' style={{width:"70%"}}/>  
            
                </div>
                <div className='col-6  p-5'>
                    <h3 className='mb-5' >Free and open market education</h3>
                     
                       
                     <p className='mb-3' >Varsity, the largest online stock market education book in the world <br/> covering everything from the basics to advanced trading.</p>
                      
                      <a href='' style={{textDecoration:"none"}} > Varsity <i class="fa-sharp fa-solid fa-arrow-right-long"></i></a>

                       <p className='mb-3 mt-5' >TradingQ&A, the most active trading and investment community in<br/> India for all your market related queries.</p>
                      
                      <a href='' style={{textDecoration:"none"}}>TradingQ&A <i class="fa-sharp fa-solid fa-arrow-right-long"></i></a>
            
                </div>

            </div>
        </div>
    );
}

export default Education;