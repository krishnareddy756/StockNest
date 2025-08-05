import React from 'react';

function Education() {
    return ( 
        <div className='container p-5'>
            <div className='row'>
                <div className='col-6 p-5'>
                    <h1 className='fs-2 mb-5'>Empowering Your Financial Knowledge</h1>
                    <h2 className='fs-4'>Join our community of learners</h2>
                    <p className='text-muted'>With over 500,000 learners, we are committed to providing the best financial education in India.</p>
                    <h2 className='fs-4'>Our Courses</h2>
                    <p className='text-muted'>Explore a wide range of courses designed to enhance your financial literacy.</p>
                    
                </div>
                <div className='col-6 p-5'>
                    <img src='media/images/education.svg' alt='Education' className='img-fluid' />
                </div>
            </div>
        </div>  
    );
}

export default Education;