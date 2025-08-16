import React from "react";
import 'bootstrap/dist/css/bootstrap.min.css'; // Import Bootstrap CSS

function ProductPage() {
    return (
        <div id='products' className="container my-5">
            {/* Heading for Products */}
            <h1 className="text-center text-white mb-5">Our Products</h1>

            {/* Category 1 */}
            <h3 className="text-white">Electrical Supplies</h3>
            <div className="row row-cols-1 row-cols-md-3 g-4">
                {/* Product 1 */}
                <div className="col">
                    <div className="card">
                        <img
                            src="transformer.png"
                            className="card-img-top"
                            alt="Product 1"
                            style={{ objectFit: "cover", height: "200px" }} 
                        />
                        <div className="card-body text-center">
                            <h5 className="card-title">Transformer</h5>
                        </div>
                    </div>
                </div>

                {/* Product 2 */}
                <div className="col">
                    <div className="card">
                        <img
                            src="Dgset.jpg"
                            className="card-img-top"
                            alt="Product 2"
                            style={{ objectFit: "cover", height: "200px" }} 
                        />
                        <div className="card-body text-center">
                            <h5 className="card-title">DG Set</h5>
                        </div>
                    </div>
                </div>

                {/* Product 3 */}
                <div className="col">
                    <div className="card">
                        <img
                            src="CableTermination.jpg"
                            className="card-img-top"
                            alt="Product 3"
                            style={{ objectFit: "cover", height: "200px" }} // Prevent overflow
                        />
                        <div className="card-body text-center">
                            <h5 className="card-title">Cable Termination</h5>
                        </div>
                    </div>
                </div>
            </div>

            {/* Category 2 */}
            <h3 className="mt-5 text-white">Automation Supplies</h3>
            <div className="row row-cols-1 row-cols-md-3 g-4">
                {/* Product 4 */}
                <div className="col">
                    <div className="card">
                        <img
                            src="PlcSupplies.jpg"
                            className="card-img-top"
                            alt="Product 4"
                            style={{ objectFit: "cover", height: "200px" }} 
                        />
                        <div className="card-body text-center">
                            <h5 className="card-title">PLC</h5>
                        </div>
                    </div>
                </div>

                {/* Product 5 */}
                <div className="col">
                    <div className="card">
                        <img
                            src="UPS.png"
                            className="card-img-top"
                            alt="Product 5"
                            style={{ objectFit: "cover", height: "200px" }} 
                        />
                        <div className="card-body text-center">
                            <h5 className="card-title">UPS</h5>
                        </div>
                    </div>
                </div>

                {/* Product 6 */}
                <div className="col">
                    <div className="card">
                        <img
                            src="PSU.png"
                            className="card-img-top"
                            alt="Product 6"
                            style={{ objectFit: "cover", height: "200px" }} 
                        />
                        <div className="card-body text-center">
                            <h5 className="card-title">Power Supply Unit</h5>
                        </div>
                    </div>
                </div>
            </div>

            {/* Category 3 */}
            <h3 className="mt-5 text-white">Instrumentation Supplies</h3>
            <div className="row row-cols-1 row-cols-md-3 g-4">
                {/* Product 7 */}
                <div className="col">
                    <div className="card">
                        <img
                            src="Switch.jpg"
                            className="card-img-top"
                            alt="Product 7"
                            style={{ objectFit: "cover", height: "200px" }} 
                        />
                        <div className="card-body text-center">
                            <h5 className="card-title">Safety Switches</h5>
                        </div>
                    </div>
                </div>

                {/* Product 8 */}
                <div className="col">
                    <div className="card">
                        <img
                            src="Sensors.jpg"
                            className="card-img-top"
                            alt="Product 8"
                            style={{ objectFit: "cover", height: "200px" }} // Prevent overflow
                        />
                        <div className="card-body text-center">
                            <h5 className="card-title">Safety Sensors</h5>
                        </div>
                    </div>
                </div>

                {/* Product 9 */}
                <div className="col">
                    <div className="card">
                        <img
                            src="Curtains.jpg"
                            className="card-img-top"
                            alt="Product 9"
                            style={{ objectFit: "cover", height: "200px" }} 
                        />
                        <div className="card-body text-center">
                            <h5 className="card-title">Light Curtains</h5>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default ProductPage;
