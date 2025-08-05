import React from 'react';

function CreateTicket() {
    return (
        <div className="container">
            <div className="row p-5 mt-5 mb-5">
                <h1 className="fs-3 mb-3">
                    To create a ticket, select a relevant topic
                </h1>
                
                <div className="col-4 p-3 mt-2 mb-2">
                    <h4 className="mb-3">
                        <i className="fa fa-plus-circle" aria-hidden="true"></i> Account Opening
                    </h4>
                    <div style={{ lineHeight: "2.5" }}>
                        <a href="#" style={{ textDecoration: "none", color: "#387ed1" }}>Getting started</a><br />
                        <a href="#" style={{ textDecoration: "none", color: "#387ed1" }}>Online</a><br />
                        <a href="#" style={{ textDecoration: "none", color: "#387ed1" }}>Offline</a><br />
                        <a href="#" style={{ textDecoration: "none", color: "#387ed1" }}>Charges</a><br />
                        <a href="#" style={{ textDecoration: "none", color: "#387ed1" }}>Company, Partnership and HUF</a><br />
                        <a href="#" style={{ textDecoration: "none", color: "#387ed1" }}>Non Resident Indian (NRI)</a><br />
                    </div>
                </div>

                <div className="col-4 p-3 mt-2 mb-2">
                    <h4 className="mb-3">
                        <i className="fa fa-user" aria-hidden="true"></i> Your StockNest Account
                    </h4>
                    <div style={{ lineHeight: "2.5" }}>
                        <a href="#" style={{ textDecoration: "none", color: "#387ed1" }}>Login credentials</a><br />
                        <a href="#" style={{ textDecoration: "none", color: "#387ed1" }}>Your Profile</a><br />
                        <a href="#" style={{ textDecoration: "none", color: "#387ed1" }}>Account modification and segment addition</a><br />
                        <a href="#" style={{ textDecoration: "none", color: "#387ed1" }}>CMR & DP ID</a><br />
                        <a href="#" style={{ textDecoration: "none", color: "#387ed1" }}>Nomination</a><br />
                        <a href="#" style={{ textDecoration: "none", color: "#387ed1" }}>Transfer and conversion of shares</a><br />
                    </div>
                </div>

                <div className="col-4 p-3 mt-2 mb-2">
                    <h4 className="mb-3">
                        <i className="fa fa-bar-chart" aria-hidden="true"></i> Trading and Markets
                    </h4>
                    <div style={{ lineHeight: "2.5" }}>
                        <a href="#" style={{ textDecoration: "none", color: "#387ed1" }}>Trading FAQs</a><br />
                        <a href="#" style={{ textDecoration: "none", color: "#387ed1" }}>Kite</a><br />
                        <a href="#" style={{ textDecoration: "none", color: "#387ed1" }}>Margins</a><br />
                        <a href="#" style={{ textDecoration: "none", color: "#387ed1" }}>Product and order types</a><br />
                        <a href="#" style={{ textDecoration: "none", color: "#387ed1" }}>Corporate actions</a><br />
                        <a href="#" style={{ textDecoration: "none", color: "#387ed1" }}>Kite features</a><br />
                    </div>
                </div>

                <div className="col-4 p-3 mt-2 mb-2">
                    <h4 className="mb-3">
                        <i className="fa fa-credit-card" aria-hidden="true"></i> Funds
                    </h4>
                    <div style={{ lineHeight: "2.5" }}>
                        <a href="#" style={{ textDecoration: "none", color: "#387ed1" }}>Fund withdrawal</a><br />
                        <a href="#" style={{ textDecoration: "none", color: "#387ed1" }}>Adding funds</a><br />
                        <a href="#" style={{ textDecoration: "none", color: "#387ed1" }}>Adding bank accounts</a><br />
                        <a href="#" style={{ textDecoration: "none", color: "#387ed1" }}>eMandates</a><br />
                    </div>
                </div>

                <div className="col-4 p-3 mt-2 mb-2">
                    <h4 className="mb-3">
                        <i className="fa fa-th" aria-hidden="true"></i> Console
                    </h4>
                    <div style={{ lineHeight: "2.5" }}>
                        <a href="#" style={{ textDecoration: "none", color: "#387ed1" }}>IPO</a><br />
                        <a href="#" style={{ textDecoration: "none", color: "#387ed1" }}>Portfolio</a><br />
                        <a href="#" style={{ textDecoration: "none", color: "#387ed1" }}>Funds statement</a><br />
                        <a href="#" style={{ textDecoration: "none", color: "#387ed1" }}>Profile</a><br />
                        <a href="#" style={{ textDecoration: "none", color: "#387ed1" }}>Reports</a><br />
                        <a href="#" style={{ textDecoration: "none", color: "#387ed1" }}>Referral program</a><br />
                    </div>
                </div>

                <div className="col-4 p-3 mt-2 mb-2">
                    <h4 className="mb-3">
                        <i className="fa fa-circle-o" aria-hidden="true"></i> Coin
                    </h4>
                    <div style={{ lineHeight: "2.5" }}>
                        <a href="#" style={{ textDecoration: "none", color: "#387ed1" }}>Understanding mutual funds and Coin</a><br />
                        <a href="#" style={{ textDecoration: "none", color: "#387ed1" }}>Coin app</a><br />
                        <a href="#" style={{ textDecoration: "none", color: "#387ed1" }}>Coin web</a><br />
                        <a href="#" style={{ textDecoration: "none", color: "#387ed1" }}>Transactions and reports</a><br />
                        <a href="#" style={{ textDecoration: "none", color: "#387ed1" }}>National Pension Scheme (NPS)</a><br />
                    </div>
                </div>
            </div>
        </div>
    );
}

export default CreateTicket;