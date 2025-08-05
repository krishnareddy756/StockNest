import React from 'react';

function Footer() {
    return ( 
        <footer className="bg-dark text-white py-5 mt-5">
            <div className="container">
                <div className="row">
                    <div className="col-md-3">
                        <h5>StockNest</h5>
                        <p className="text-muted">Your trusted partner for smart investing and trading solutions.</p>
                    </div>
                    <div className="col-md-3">
                        <h6>Company</h6>
                        <ul className="list-unstyled">
                            <li><a href="#" className="text-muted text-decoration-none">About</a></li>
                            <li><a href="#" className="text-muted text-decoration-none">Products</a></li>
                            <li><a href="#" className="text-muted text-decoration-none">Pricing</a></li>
                            <li><a href="#" className="text-muted text-decoration-none">Careers</a></li>
                        </ul>
                    </div>
                    <div className="col-md-3">
                        <h6>Support</h6>
                        <ul className="list-unstyled">
                            <li><a href="#" className="text-muted text-decoration-none">Contact</a></li>
                            <li><a href="#" className="text-muted text-decoration-none">Support Portal</a></li>
                            <li><a href="#" className="text-muted text-decoration-none">Z-Connect blog</a></li>
                            <li><a href="#" className="text-muted text-decoration-none">List of charges</a></li>
                        </ul>
                    </div>
                    <div className="col-md-3">
                        <h6>Account</h6>
                        <ul className="list-unstyled">
                            <li><a href="#" className="text-muted text-decoration-none">Open an account</a></li>
                            <li><a href="#" className="text-muted text-decoration-none">Fund transfer</a></li>
                            <li><a href="#" className="text-muted text-decoration-none">60 day challenge</a></li>
                        </ul>
                    </div>
                </div>
                <hr className="my-4" />
                <div className="row">
                    <div className="col-md-8">
                        <p className="text-muted small mb-0">
                            NSE: ZERODHA & BSE: 6461. We are a member of NSE, BSE. We are registered with SEBI as a stock broker.
                        </p>
                    </div>
                    <div className="col-md-4 text-md-end">
                        <p className="text-muted small mb-0">&copy; 2025 StockNest. All rights reserved.</p>
                    </div>
                </div>
            </div>
        </footer>
    );
}

export default Footer;