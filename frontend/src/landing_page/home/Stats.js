import React from 'react';

function Stats() {
    return ( 
        <div className='container p-3'>
            <div className='row p-5'>
                <div className='col-6  p-5'>
                    <h4 className='mb-5' >Trust with confidence</h4>
                     
                     <h5>Customer-first always</h5>    
                     <p className='text-muted'>That's why 1.3+ crore customers trust Zerodha with 3.5+ lakh crores worth of equity investments.</p>
                    
                     <h5>No spam or gimmicks</h5>    
                     <p className='text-muted'>No gimmicks , spam ,"gamification", or annoying push notifications. High quality apps that you use at your pace, the way you like.</p>
                
                     <h5>The Zerodha universe</h5>    
                     <p className='text-muted'>Not just an app, but a whole ecosystem. Our investments in 30+ fintech startups offer you tailored services specific to your needs.</p>
                   
                     <h5>Do better with money</h5>    
                     <p className='text-muted'>With initiatives like Nudge and Kill Switch, we don't just facilitate transactions, but actively help you do better with your money.</p>
                    <br/>
                </div>

                 <div className='col-6 p-5'>
                  <img src='media\images\ecosystem.png' alt ='ecosystem' style={{width:"90%"}}/>  
                <div className='text-center'>
                    <a href=''className='mx-5'style={{textDecoration:"none"}}>Explore our products <i class="fa-sharp fa-solid fa-arrow-right-long"></i></a>
                    <a href=''style={{textDecoration:"none"}}>Try Kite <i class="fa-sharp fa-solid fa-arrow-right-long"></i></a>
                </div>
                </div>
            </div>
        </div>
     );
}

export default Stats;