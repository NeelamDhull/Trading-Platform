import React from 'react';

function Brokerage() {
    return ( 
        <div className='container'>
            <div className='row p-5 mt-5 border-top'>
                <div className='col-8 p-3'>
                    <a href=''style={{textDecoration:"none"}}><h3 className='fs-5 text-center mb-3'>Brokerage calculator</h3></a>
                    <ul style={{lineHeight:"2", fontSize:"12px"}} className=' text-muted' >
                        <li>Call & Trade and RMS auto-squareoff: Additional charges of &#x20B9; 50 + GST per order </li>
                        <li>Digital contract notes will be sent via e-mail.</li>
                        <li>Physical copies of contract notes, if required, shall be charged &#x20B9; 20 per contract note. Courier charges apply.</li>
                        <li>For NRI account (non PIS), 0.5% or &#x20B9; 100 per executed order for equity (whichever is lower)</li>
                        <li>For NRI account (PIS), 0.5% or &#x20B9; 200 per executed order for equity (whichever is lower)</li>
                        <li>If the account is in debit balance, any order placed will be charged &#x20B9; 40 per executed order instead of &#x20B9; 20 per executed order.</li>
                    </ul>
                </div>
                <div className='col-4 p-3'>
                 <a href=''style={{textDecoration:"none"}}> <h3 className='fs-5 text-center mb-3'>List of charges</h3></a>
                </div>
            </div>
        </div>
        
     );
}

export default Brokerage;