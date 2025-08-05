import React from 'react';

function LeftSection() {
    return (
        <div className="container mt-5">
            <div className="row">
                <div className="col-6 p-5">
                    <img src="media/images/kite.png" alt="Kite Platform" style={{ width: "90%" }} />
                </div>
                <div className="col-6 p-5 mt-5">
                    <h1 className="mb-3">Kite</h1>
                    <p className="text-muted mb-3">
                        Our ultra-fast flagship trading platform with streaming market data, advanced charts, 
                        an elegant UI, and more. Enjoy the Kite experience seamlessly on your Android and iOS devices.
                    </p>
                    <div className="mt-3">
                        <a href="#" className="text-decoration-none me-4">
                            Try demo →
                        </a>
                        <a href="#" className="text-decoration-none">
                            Learn more →
                        </a>
                    </div>
                    <div className="mt-4">
                        <img src="media/images/googlePlayBadge.svg" alt="Google Play" style={{ width: "150px" }} className="me-3" />
                        <img src="media/images/appstoreBadge.svg" alt="App Store" style={{ width: "150px" }} />
                    </div>
                </div>
            </div>

            <div className="row">
                <div className="col-6 p-5 mt-5">
                    <h1 className="mb-3">Console</h1>
                    <p className="text-muted mb-3">
                        The central dashboard for your StockNest account. Gain insights into your trades and investments 
                        with in-depth reports and visualisations.
                    </p>
                    <div className="mt-3">
                        <a href="#" className="text-decoration-none">
                            Learn more →
                        </a>
                    </div>
                </div>
                <div className="col-6 p-5">
                    <img src="media/images/console.png" alt="Console Dashboard" style={{ width: "90%" }} />
                </div>
            </div>

            <div className="row">
                <div className="col-6 p-5">
                    <img src="media/images/coin.png" alt="Coin Platform" style={{ width: "90%" }} />
                </div>
                <div className="col-6 p-5 mt-5">
                    <h1 className="mb-3">Coin</h1>
                    <p className="text-muted mb-3">
                        Buy direct mutual funds online, commission-free, delivered directly to your Demat account. 
                        Enjoy the investment experience on your Android and iOS devices.
                    </p>
                    <div className="mt-3">
                        <a href="#" className="text-decoration-none">
                            Coin →
                        </a>
                    </div>
                </div>
            </div>

            <div className="row">
                <div className="col-6 p-5 mt-5">
                    <h1 className="mb-3">Kite Connect API</h1>
                    <p className="text-muted mb-3">
                        Build powerful trading platforms and experiences with our super simple HTTP/JSON APIs. 
                        If you are a startup, build your investment app and showcase it to our clientbase.
                    </p>
                    <div className="mt-3">
                        <a href="#" className="text-decoration-none">
                            Kite Connect →
                        </a>
                    </div>
                </div>
                <div className="col-6 p-5">
                    <img src="media/images/kiteconnect.png" alt="Kite Connect API" style={{ width: "90%" }} />
                </div>
            </div>
        </div>
    );
}

export default LeftSection;
