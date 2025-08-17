import React from 'react';

function Awards() {
    return ( 
        <div className='container mt-5'>
            <div className='row'>
                <div className='col-6 p-5'>
                    <img src='media/images/largestBroker.svg'/>
                </div>
                <div className='col-6 p-5 mt-3'>
                    <h1>Largest stock broker in India</h1>
                    <p className='mb-5'>We are proud to be the largest stock broker in India, providing top-notch services to our clients.</p>
                    <div className='row'>
                        <div className='col-6'>
                            <ul>
                                <li>
                                    <p>Futures and Options</p>
                                </li>
                                <li>
                                    <p>Equity</p>
                                </li>
                                <li>
                                    <p>Commodities</p>
                                </li>
                            </ul>
                        </div>
                        <div className='col-6'>
                            <ul>
                                <li>
                                    <p>Mutual Funds</p>
                                </li>
                                <li>
                                    <p>Exchange Traded Funds</p>
                                </li>
                                <li>
                                    <p>Initial Public Offerings</p>
                                </li>
                            </ul>
                        </div>
                     </div>
                     <img src='media/images/pressLogos.png' alt='Press Logos' style={{width:"90%"}} />
                </div>
            </div>
        </div>
     );
}

export default Awards;