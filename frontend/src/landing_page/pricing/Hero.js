import React from 'react';

function Hero() {
    return ( 
        <div className='container'>
            <div className='row border-bottom  text-center p-5 mt-3'>
                <h1> Pricing</h1>
                <h3 className='text-muted fs-5 mt-3'>Free equity investments and flat &#x20B9; 20 Intraday and F&O trades</h3>
            </div>

             <div className='row p-5 mt-3 text-center'>
                <div className='col-4 p-4'>
                  <img src='media\images\pricingEquity.svg' alt=''/>
                  <h1 className='fs-3'> Free equity delivery</h1>
                  <p className='text-small text-muted'> All equity delivery investments(NSE,BSE), <br/> are absolutely free - &#x20B9;0 brokerage.</p>
                </div>

                <div className='col-4 p-4'>
                  <img src='media\images\intradayTrades.svg' alt=''/>
                  <h1 className='fs-3'>Intraday and F&O trades </h1>
                  <p className='text-small text-muted'>Flat  &#x20B9; 20 or 0.03% (whichever is lower) per executed order on intraday trades across equity, currency, and commodity trades</p>
                </div>

                <div className='col-4 p-4'>
                 <img src='media\images\pricingMF.svg'alt=''/>
                 <h1 className='fs-3'> Free direct MFy</h1>
                 <p className='text-small text-muted'> All direct mutual fund investments are absolutely free - &#x20B9; 0 commissions & DP charges.</p>
                </div>
             </div>
        </div>
        
     );
}

export default Hero;