import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css'; // Bootstrap CSS


const ServicesSection = () => {
  return (
    <div id= 'services' className="services-section container my-5 ">
      <h1 class='text-center text-white text-bold'>OUR SERVICES</h1>
      <h1 class='text-center text-white text-bold'>DESIGN ENGINEERING</h1>
      <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
        
        {/* Design Engineering Card */}
        <div className="col">
          <div className="card shadow-lg border-0" style={{ height: '450px' }}>
            <img
              src="Design.png"
              className="card-img-top"
              alt="Design Engineering"
              style={{ objectFit: 'cover', height: '250px' }}
            />
            <div className="card-body text-center">
              <h3 className="card-title">Design Drafting</h3>
              <ul className="list-unstyled">
                <li><i className="bi bi-check-circle" style={{ color: '#17A2B8' }}></i> Preparation of Single Line Diagram</li>
                <li><i className="bi bi-check-circle" style={{ color: '#17A2B8' }}></i> General Arrangement</li>
                <li><i className="bi bi-check-circle" style={{ color: '#17A2B8' }}></i> Schematic Diagrams</li>
                <li><i className="bi bi-check-circle" style={{ color: '#17A2B8' }}></i> Bill of Materials</li>
                <li><i className="bi bi-check-circle" style={{ color: '#17A2B8' }}></i> Busbar / BBT Design</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Cable Engineering Card */}
        <div className="col">
          <div className="card shadow-lg border-0" style={{ height: '450px' }}>
            <img
              src="Cable.png"
              className="card-img-top"
              alt="Cable Engineering"
              style={{ objectFit: 'cover', height: '250px' }}
            />
            <div className="card-body text-center">
              <h3 className="card-title">Cable Engineering</h3>
              <ul className="list-unstyled">
                <li><i className="bi bi-check-circle" style={{ color: '#17A2B8' }}></i> Cable Sizing</li>
                <li><i className="bi bi-check-circle" style={{ color: '#17A2B8' }}></i> Cable Glands</li>
                <li><i className="bi bi-check-circle" style={{ color: '#17A2B8' }}></i> Cable Schedules</li>
                <li><i className="bi bi-check-circle" style={{ color: '#17A2B8' }}></i> Loop Wiring Diagrams</li>
                <li><i className="bi bi-check-circle" style={{ color: '#17A2B8' }}></i> Cable Lugs</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Equipment Engineering Card */}
        <div className="col">
          <div className="card shadow-lg border-0" style={{ height: '450px' }}>
            <img
              src="Equipment.png"
              className="card-img-top"
              alt="Equipment Engineering"
              style={{ objectFit: 'cover', height: '250px' }}
            />
            <div className="card-body text-center">
              <h3 className="card-title">Equipment Engineering</h3>
              <ul className="list-unstyled">
                <li><i className="bi bi-check-circle" style={{ color: '#17A2B8' }}></i> ECR Equipment Layout</li>
                <li><i className="bi bi-check-circle" style={{ color: '#17A2B8' }}></i> Electrical Equipment Engineering</li>
                <li><i className="bi bi-check-circle" style={{ color: '#17A2B8' }}></i> Instrumentation Engineering</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <h1 class='text-center text-white text-bold mt-5'>LAYOUT ENGINEERING</h1>
      <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
        
        {/* Cable Tray Routing */}
        <div className="col">
          <div className="card shadow-lg border-0" style={{ height: '450px' }}>
            <img
              src="CableTray.png"
              className="card-img-top"
              alt="Design Engineering"
              style={{ objectFit: 'cover', height: '250px' }}
            />
            <div className="card-body text-center">
              <h3 className="card-title">Cable Tray Routing</h3>
              <ul className="list-unstyled">
                <li><i className="bi bi-check-circle" style={{ color: '#17A2B8' }}></i> Cable gallery</li>
                <li><i className="bi bi-check-circle" style={{ color: '#17A2B8' }}></i> Tray sizing</li>
                <li><i className="bi bi-check-circle" style={{ color: '#17A2B8' }}></i> Tray routing & BOQ</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Earting Card */}
        <div className="col">
          <div className="card shadow-lg border-0" style={{ height: '450px' }}>
            <img
              src="Earting.png"
              className="card-img-top"
              alt="Cable Engineering"
              style={{ objectFit: 'cover', height: '250px' }}
            />
            <div className="card-body text-center">
              <h3 className="card-title">Earting</h3>
              <ul className="list-unstyled">
                <li><i className="bi bi-check-circle" style={{ color: '#17A2B8' }}></i> Earthing Design & Sizing</li>
                <li><i className="bi bi-check-circle" style={{ color: '#17A2B8' }}></i> Preparation of BOM</li>
                <li><i className="bi bi-check-circle" style={{ color: '#17A2B8' }}></i> Layouts and Typical Installations</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Lighting Card */}
        <div className="col">
          <div className="card shadow-lg border-0" style={{ height: '450px' }}>
            <img
              src="Lighting.png"
              className="card-img-top"
              alt="Equipment Engineering"
              style={{ objectFit: 'cover', height: '250px' }}
            />
            <div className="card-body text-center">
              <h3 className="card-title">Lighting</h3>
              <ul className="list-unstyled">
                <li><i className="bi bi-check-circle" style={{ color: '#17A2B8' }}></i> Lighting Load Calculations & Distributions</li>
                <li><i className="bi bi-check-circle" style={{ color: '#17A2B8' }}></i> Layouts and Typical Connections</li>
                <li><i className="bi bi-check-circle" style={{ color: '#17A2B8' }}></i> Dialux Calculation</li>
              </ul>
            </div>
          </div>
        </div>

       {/* Electrical Expedite */}
        <div className="col">
          <div className="card shadow-lg border-0" style={{ height: '450px' }}>
            <img
              src="Lighting.png"
              className="card-img-top"
              alt="Equipment Engineering"
              style={{ objectFit: 'cover', height: '250px' }}
            />
            <div className="card-body text-center">
              <h3 className="card-title">Electrical Expedite</h3>
              <ul className="list-unstyled">
                <li><i className="bi bi-check-circle" style={{ color: '#17A2B8' }}></i> Client supplier follow-up & report ECR Equipment Layout</li>
                <li><i className="bi bi-check-circle" style={{ color: '#17A2B8' }}></i> Panel inspection & Testing</li>
                <li><i className="bi bi-check-circle" style={{ color: '#17A2B8' }}></i> Audit of existing loads & report</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      
     <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
        
        {/* Cable Tray Routing */}
        <div className="col">
            <h1 class='text-white text-bold mt-5'>PLC and Panel</h1>
          <div className="card shadow-lg border-0" style={{ height: '450px' }}>
            <img
              src="CableTray.png"
              className="card-img-top"
              alt="Design Engineering"
              style={{ objectFit: 'cover', height: '250px' }}
            />
            <div className="card-body text-center">
              <ul className="list-unstyled">
                <li><i className="bi bi-check-circle" style={{ color: '#17A2B8' }}></i> PLC/DCS Panel GA & IGA Drawings</li>
                <li><i className="bi bi-check-circle" style={{ color: '#17A2B8' }}></i> Power & Control Schematic Diagrams</li>
                <li><i className="bi bi-check-circle" style={{ color: '#17A2B8' }}></i> System Architecture & IO Allocation</li>
                <li><i className="bi bi-check-circle" style={{ color: '#17A2B8' }}></i> Wiring Table & Interconnection Details</li>
                <li><i className="bi bi-check-circle" style={{ color: '#17A2B8' }}></i> GA and Schematics working</li>
                <li><i className="bi bi-check-circle" style={{ color: '#17A2B8' }}></i> Load list & Power Balancing</li>
                <li><i className="bi bi-check-circle" style={{ color: '#17A2B8' }}></i> MCT (Multi Cable Transit System)</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Earting Card */}
        <div className="col">
            <h1 class='text-white text-bold mt-5'>E House Services</h1>
          <div className="card shadow-lg border-0" style={{ height: '450px' }}>
            <img
              src="Earting.png"
              className="card-img-top"
              alt="Cable Engineering"
              style={{ objectFit: 'cover', height: '250px' }}
            />
            <div className="card-body text-center">
              <ul className="list-unstyled">
                <li><i className="bi bi-check-circle" style={{ color: '#17A2B8' }}></i> E House Sizing</li>
                <li><i className="bi bi-check-circle" style={{ color: '#17A2B8' }}></i> E House Supplying</li>
                <li><i className="bi bi-check-circle" style={{ color: '#17A2B8' }}></i> Panel Location Layout</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Lighting Card */}
        <div className="col">
            <h1 class='text-white text-bold mt-5'>Winding Services</h1>
          <div className="card shadow-lg border-0" style={{ height: '450px' }}>
            <img
              src="Lighting.png"
              className="card-img-top"
              alt="Equipment Engineering"
              style={{ objectFit: 'cover', height: '250px' }}
            />
            <div className="card-body text-center">
              <ul className="list-unstyled">
                <li><i className="bi bi-check-circle" style={{ color: '#17A2B8' }}></i> All types of Motor Winding</li>
                <li><i className="bi bi-check-circle" style={{ color: '#17A2B8' }}></i> Control Trafo Winding</li>
                <li><i className="bi bi-check-circle" style={{ color: '#17A2B8' }}></i> DC Motor Winding</li>
                <li><i className="bi bi-check-circle" style={{ color: '#17A2B8' }}></i> Motor Connection Winding</li>
                <li><i className="bi bi-check-circle" style={{ color: '#17A2B8' }}></i> Motor Lathe Works</li>
                <li><i className="bi bi-check-circle" style={{ color: '#17A2B8' }}></i> Annual Maintanence of Motors</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ServicesSection;
