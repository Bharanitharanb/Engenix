import React from "react";
import 'bootstrap/dist/css/bootstrap.min.css';  
import 'bootstrap-icons/font/bootstrap-icons.css';  
import '@fortawesome/fontawesome-free/css/all.min.css';
import './About.css'


function About() {
   
    return (
        <div id="about">
        <h1 class="text-center text-white text-bold">Corporate Profile</h1>
        <div class="d-flex flex-column align-items-start ms-5 bg-light">
            <h4 style={{color:'#2f1d80ff'}}>50 YEARS Of EXCELLENCE</h4>
            <p>Engenix is established in 2002 with the vision to provide the Best Electrical & Automation engineering Design solution for Cement Plant, Steel Plant, Oil & Gas Plant, Conveying system, Bulk Material Handling Equipment, Ship Unloader & Wagon Tippler , E-House and industrial plants and also we supply All Types of Industrial Electrical Components & Consumables goods</p>
            <p>Expertise in Software for Electrical Design</p>
            <ol className="list-unstyled">
                <li>
                    <i className="bi bi-lightning-fill me-2 text-info"></i>E PLAN
                </li>
                <li>
                     <i className="bi bi-lightning-fill me-2 text-info"></i>Autocad
                </li>
            </ol>
        </div>
         <div class="d-flex flex-column align-items-start ms-5 bg-light">
            <h4 style={{color:'#2f1d80ff'}}>OUR CONCEPT</h4>
            <p class='text-bold'>To provide End to End solution for large projects</p>
            <p class='text-bold'>Single Point responsibility tailored to satisfy project requirement</p>
            <p class='text-bold'>Encompasses all major functions in Project</p>
            <ol className="list-unstyled">
               <li>
                <i className="bi bi-lightning-fill me-2 text-info"></i>Design
               </li>
               <li>
                <i className="bi bi-lightning-fill me-2 text-info"></i>Engineering
               </li>
               <li>
                <i className="bi bi-lightning-fill me-2 text-info"></i>Supply
               </li>
            </ol>
         </div>
           <hr className="my-4" />

         <div className="history" class="container my-5">
            <h1 class='text-center text-white text-bold'>OUR HISTORY</h1>
            <div class="d-flex align-items-start ms-5">

                <div class="d-flex flex-column align-items-start col-md-4 p-4 border rounded-3 shadow-lg bg-light mt-5">
                <i className="fas fa-handshake text-primary" style={{ fontSize: '3rem' }}></i>
                <h1 style={{color:'#2f1d80ff'}}>1977</h1>
               <p class="text-muted">Started with collabration</p>
               <p class="text-dark">We started as partnership company as service & traders with the name of Bharath Electricals till 2002</p>
               </div>

                 <div class="d-flex flex-column align-items-start col-md-4 p-4 border rounded-3 shadow-lg bg-light mt-5">
                <i class="bi bi-rocket text-primary" style={{fontSize: '3rem'}}></i>
                <h1 style={{color:'#2f1d80ff'}}>2002</h1>
               <p class="text-muted">Evolved as an Individual</p>
               <p class="text-dark">After completion of 25yrs of partnership new company started as Raghav Electricals</p>
               </div>

                <div class="d-flex flex-column align-items-start col-md-4 p-4 border rounded-3 shadow-lg bg-light mt-5">
                <i className="bi bi-globe text-primary" style={{ fontSize: '3rem' }}></i>
                <h1 style={{color:'#2f1d80ff'}}>2021</h1>
               <p class="text-muted">Revamp for future</p>
               <p class="text-dark">Company emerged as Raghav Electric to elevate our level upto global market level</p>
               </div>
            </div>
         </div>
 <hr className="my-4" />

        <div className="container my-5">
             <h1 class='text-center text-white text-bold'>OUR PHILOSOPHY</h1>
      <div className="card p-4 rounded-5 shadow-sm bg-light mt-3">
        <h4 style={{color:'#2f1d80ff'}}>
          VISION
        </h4>
        <p>To be the technology partner of choice for forward looking customers by collaboratively transforming technology into business advantage.</p>
        </div>
        <div className="card p-4 rounded-5 shadow-sm bg-light mt-3">
        <h4 style={{color:'#2f1d80ff'}}>
          MISION
        </h4>
        <p>We will provide our clients with technically excellent and innovative solutions with an emphasis on quality, integrity, costs, responsiveness, and timeliness.</p>
        </div>
        <div className="card p-4 rounded-5 shadow-sm bg-light mt-3">
        <h4 style={{color:'#2f1d80ff'}}>
          CORE VALUES
        </h4>
        <ul>
        <li>Customer satisfaction & loyalty</li>
        <li>Operate with integrity & accountability</li>
        <li>Organizational & individual growth</li>
        <li>Technical excellence with professional ethics</li>
        <li>Value openness, trust & respect</li>
        <li>Promote innovation & leadership</li>
      </ul>
      </div>
    </div>
    <hr className="my-4" />

    <div className="container my-5">
      <h1 class='text-center text-white text-bold'>DISCOVER OUR CAPABILITIES</h1>
      <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">

        {/* Feasibility Study Card */}
        <div className="col" class='cap'>
          <div className="card p-4 text-center shadow-sm special-card">
            <i className="bi bi-bar-chart-line-fill" style={{ fontSize: '3rem', color: '#17A2B8' }}></i>
            <h3 className="mt-3" style={{ color: '#333' }}>Feasibility Study</h3>
            <p className="text-muted">Assessing the potential and viability of energy solutions.</p>
          </div>
        </div>

        {/* Basebuild Design Card */}
        <div className="col">
          <div className="card p-4 text-center shadow-sm special-card" style={{ backgroundColor: '#f7f7f7' }}>
            <i className="bi bi-pencil-square" style={{ fontSize: '3rem', color: '#17A2B8' }}></i>
            <h3 className="mt-3" style={{ color: '#333' }}>Basebuild Design</h3>
            <p className="text-muted">Designing electrical infrastructures for your building.</p>
          </div>
        </div>

        {/* Hookup Design Card */}
        <div className="col">
          <div className="card p-4 text-center shadow-sm special-card" style={{ backgroundColor: '#f7f7f7' }}>
            <i className="bi bi-plug" style={{ fontSize: '3rem', color: '#17A2B8' }}></i>
            <h3 className="mt-3" style={{ color: '#333' }}>Hookup Design</h3>
            <p className="text-muted">Connecting your building to the energy grid safely and efficiently.</p>
          </div>
        </div>

        {/* Tendering Card */}
        <div className="col">
          <div className="card p-4 text-center shadow-sm special-card" style={{ backgroundColor: '#f7f7f7' }}>
            <i className="bi bi-file-earmark-zip" style={{ fontSize: '3rem', color: '#17A2B8' }}></i>
            <h3 className="mt-3" style={{ color: '#333' }}>Tendering</h3>
            <p className="text-muted">Preparing and submitting electrical system tenders for projects.</p>
          </div>
        </div>

        {/* Project Management Card */}
        <div className="col">
          <div className="card p-4 text-center shadow-sm special-card" style={{ backgroundColor: '#f7f7f7' }}>
            <i className="bi bi-person-check" style={{ fontSize: '3rem', color: '#007BFF' }}></i>
            <h3 className="mt-3" style={{ color: '#333' }}>Project Management</h3>
            <p className="text-muted">Managing the all electrical projects from start to finish.</p>
          </div>
        </div>

        {/* Strategic Procurement Card */}
        <div className="col">
          <div className="card p-4 text-center shadow-sm special-card" style={{ backgroundColor: '#f7f7f7' }}>
            <i className="bi bi-clipboard-check" style={{ fontSize: '3rem', color: '#17A2B8' }}></i>
            <h3 className="mt-3" style={{ color: '#333' }}>Strategic Procurement</h3>
            <p className="text-muted">Acquiring the best materials for energy projects at optimal prices.</p>
          </div>
        </div>

        {/* EPCM Card */}
        <div className="col">
          <div className="card p-4 text-center shadow-sm special-card" style={{ backgroundColor: '#f7f7f7' }}>
            <i className="bi bi-gear" style={{ fontSize: '3rem', color: '#17A2B8' }}></i>
            <h3 className="mt-3" style={{ color: '#333' }}>EPCM</h3>
            <p className="text-muted">Engineering, Procurement, and Construction Management.</p>
          </div>
        </div>

        {/* General Planner Card */}
        <div className="col">
          <div className="card p-4 text-center shadow-sm special-card" style={{ backgroundColor: '#f7f7f7' }}>
            <i className="bi bi-calendar-check" style={{ fontSize: '3rem', color: '#17A2B8' }}></i>
            <h3 className="mt-3" style={{ color: '#333' }}>General Planner</h3>
            <p className="text-muted">Strategic planning for the electrical systems in your building.</p>
          </div>
        </div>

        {/* Energy Saving Solution Card */}
        <div className="col">
          <div className="card p-4 text-center shadow-sm special-card" style={{ backgroundColor: '#f7f7f7' }}>
            <i className="bi bi-lightbulb" style={{ fontSize: '3rem', color: '#17A2B8' }}></i>
            <h3 className="mt-3" style={{ color: '#333' }}>Energy Saving Solution</h3>
            <p className="text-muted">Innovative solutions to save energy and reduce costs.</p>
          </div>
        </div>

        {/* Project Controlling Card */}
        <div className="col">
          <div className="card p-4 text-center shadow-sm special-card" style={{ backgroundColor: '#f7f7f7' }}>
            <i className="bi bi-gear" style={{ fontSize: '3rem', color: '#17A2B8' }}></i>
            <h3 className="mt-3" style={{ color: '#333' }}>Project Controlling</h3>
            <p className="text-muted">Monitoring and controlling project progress to stay on track.</p>
          </div>
        </div>

        {/* Testing, Commissioning, Startup Card */}
        <div className="col">
          <div className="card p-4 text-center shadow-sm special-card" style={{ backgroundColor: '#f7f7f7' }}>
            <i className="bi bi-box-arrow-up-right" style={{ fontSize: '3rem', color: '#17A2B8' }}></i>
            <h3 className="mt-3" style={{ color: '#333' }}>Testing, Commissioning</h3>
            <p className="text-muted">Testing and starting up electrical systems to ensure proper operation.</p>
          </div>
        </div>

      </div>
    </div>
    <hr className="my-4" />
    
    </div>
  );
};

export default About;