import React from 'react';
import { Link } from 'react-router-dom';

function NotFound() {
    return ( 
        <div className="container p-5 mb-5">
            <div className="row text-center">
                <div className="col-12">
                    <h1 className='mt-5 display-1 text-muted'>
                        404
                    </h1>
                    <h2 className='mb-4'>
                        Page Not Found
                    </h2>
                    <p className='text-muted mb-4'>
                        Sorry, the page you are looking for doesn't exist or has been moved.
                    </p>
                    <div>
                        <Link to="/" className='btn btn-primary me-3'>
                            Go to Home
                        </Link>
                        <Link to="/signup" className='btn btn-outline-primary'>
                            Sign Up
                        </Link>
                    </div>
                </div>
            </div>
        </div>
     );
}

export default NotFound;