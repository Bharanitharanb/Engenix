import React from "react";
import 'bootstrap-icons/font/bootstrap-icons.css'; // Import Bootstrap Icons

function Contact() {
    return (
        <div id='contact' className="container my-5">
            <div className='card p-4 shadow-sm mt-3' style={{  color: 'black',backgroundColor:'#1a6ddaff' }}>
                <h1 className='text-center text-white'>Contact Us</h1>

                <div className="row mt-4">
                    {/* Contact Info Card */}
                    <div className="col-md-6">
                        <div className="card p-4 bg-white shadow-sm">
                            <h4 className="text-center">Contact Information</h4>
                            <div>
                                <p style={{ marginBottom: '0.5rem', fontWeight:'bold' }}><i className="bi bi-telephone" style={{ color: '#007BFF', marginRight: '10px' }}></i> Call Us</p>
                                <p style={{ marginTop: '0' }}>+91 9994824697</p>

                                <p style={{ marginBottom: '0.5rem', fontWeight:'bold' }}><i className="bi bi-envelope" style={{ color: '#007BFF', marginRight: '10px' }}></i> Email Us</p>
                                <p style={{ marginTop: '0' }}>raghav@raghavelectric.com</p>

                                {/* Dummy Address with Google Map */}
                                <p style={{ marginBottom: '0.5rem', fontWeight:'bold' }}><i className="bi bi-geo-alt" style={{ color: '#007BFF', marginRight: '10px' }}></i> Visit Us</p>
                                <p style={{ marginTop: '0' }}>
                                    841/280-B Tenkasi Road Rajapalayam -626117
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Form Card */}
                    <div className="col-md-6">
                        <div className="card p-4 bg-white shadow-sm">
                            <h4 className="text-center">Send Us a Message</h4>
                            <form>
                                {/* Name Field */}
                                <div className="mb-3">
                                    <label htmlFor="name" className="form-label" style={{color:'#2f1d80ff'}}>Your Name</label>
                                    <input type="text" className="form-control" id="name" placeholder="Enter your name" required />
                                </div>

                                {/* Email Field */}
                                <div className="mb-3">
                                    <label htmlFor="email" className="form-label" style={{color:'#2f1d80ff'}}>Your Email</label>
                                    <input type="email" className="form-control" id="email" placeholder="Enter your email" required />
                                </div>

                                {/* Message Field */}
                                <div className="mb-3">
                                    <label htmlFor="message" className="form-label" style={{color:'#2f1d80ff'}}>Your Message</label>
                                    <textarea className="form-control" id="message" rows="4" placeholder="Enter your message" required></textarea>
                                </div>

                                {/* Submit Button */}
                                <div className="text-center">
                                    <button type="submit" className="btn btn-primary">Submit</button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>

        </div>
    );
}

export default Contact;
