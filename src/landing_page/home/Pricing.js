import React from 'react';

function Pricing() {
    return ( 
        <div className='container p-5'>
            <div className='row text-center'>
                <div className='col'>
                    <h2 className='fs-4'>Basic Plan</h2>
                    <p className='text-muted'>Ideal for individual investors.</p>
                    <h3 className='fs-5'>$10/month</h3>
                    <a href="/pricing/basic" className="btn btn-link">See Pricing</a>
                </div>
                <div className='col'>
                    <h2 className='fs-4'>Pro Plan</h2>
                    <p className='text-muted'>Advanced tools for serious traders.</p>
                    <h3 className='fs-5'>$30/month</h3>
                    <a href="/pricing/pro" className="btn btn-link">See Pricing</a>
                </div>
                <div className='col'>
                    <h2 className='fs-4'>Enterprise Plan</h2>
                    <p className='text-muted'>Custom solutions for large organizations.</p>
                    <h3 className='fs-5'>Contact Us</h3>
                    <a href="/pricing/enterprise" className="btn btn-link">See Pricing</a>
                </div>
            </div>
        </div>
    );
}

export default Pricing;
