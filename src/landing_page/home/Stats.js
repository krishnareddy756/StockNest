import React from 'react';

function Stats() {
    return ( 
        <div className='container p-3'>
            <div className='row p-5'>
                <div className='col-6 p-5'>
                    <h1 className='fs-2 mb-5'>Empowering Your Financial Journey</h1>
                    <h2 className='fs-4'>Join over 1 million users</h2>
                    <p className='text-muted'>With over 10 million users, we are committed to providing the best trading experience in India.</p>
                    <h2 className='fs-4'>Our Ecosystem</h2>
                    <p className='text-muted'>Discover a wide range of financial services tailored to your needs.</p>
                    <h2 className='fs-4'>Our Commitment</h2>
                    <p className='text-muted'>We are dedicated to ensuring your financial success through innovative solutions and expert guidance.</p>
                    <h2 className='fs-4'>Our Vision</h2>
                    <p className='text-muted'>To be the leading financial services provider in India, empowering individuals to achieve their financial goals.</p>


                </div>
                <div className='col-6'>
                    <img src='media/images/ecosystem.png' style={{ width: "75%" }} />
                </div>
                <div className='text-center '>
                    <a href='#' className='mx-5' style={{ textDecoration: 'none', color: '#007bff' }}>Learn More</a>
                    <a href='#' style={{ textDecoration: 'none', color: '#007bff' }}>Get Started <i className='fas fa-arrow-right'></i></a>
                </div>
            </div>
        </div>
     );
}

export default Stats;