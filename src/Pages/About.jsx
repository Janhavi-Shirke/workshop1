import React from 'react'

function About() {
  return (
    <div className="container my-5">
      <div className="row align-items-center">
        <div className="col-md-6 mb-4 mb-md-0">
          <img
            src="img/about.png"
            alt="About Us"
            className="img-fluid rounded shadow"
          />
        </div>

        <div className="col-md-6">
          <h2 className="mb-3">About Us</h2>
          <p className="text-muted">
            Welcome to <strong>EventEase</strong>your trusted partner in creating unforgettable moments. 
            We understand that planning an event can be stressful, time-consuming, and overwhelming — but 
            it doesn’t have to be. That’s where we come in.Our mission is simple: to make event planning easy, 
            enjoyable, and stress-free. From intimate birthday celebrations to grand weddings and professional 
            corporate events, we provide everything you need under one roof.We believe that every event tells a story, 
            and our role is to make your story shine. By combining creativity, innovation, and professional expertise, 
            we bring your ideas to life and ensure that your event is remembered for years to come.
            <p className="text-muted"></p>
            At EventEase, we don’t just plan events — we create experiences.
          </p>
          <button className="btn btn-primary mt-3">Learn More</button>
        </div>
      </div>

      <div className="row mt-5">
        <div className="col-md-4 text-center">
          <h4>Our Mission</h4>
          <p className="text-muted">
           To deliver exceptional event planning services that turn ordinary gatherings into extraordinary experiences,
            while making the process simple, affordable, and enjoyable for everyone.
          </p>
        </div>
        <div className="col-md-4 text-center">
          <h4>Our Vision</h4>
          <p className="text-muted">
            To become the most trusted and innovative event planning platform, known for creativity, reliability, and making dream events come true.
          </p>
        </div>
        <div className="col-md-4 text-center">
          <h4>Our Values</h4>
          <p className="text-muted">
            We believe in putting our customers first, delivering reliable services, and working with creativity and collaboration to design unique experiences.
          </p>
        </div>
      </div>
    </div>
  )
}

export default About