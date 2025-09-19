import React from 'react'

function Service() {
  return (
    <div className="container my-5">
      <div className="row align-items-center">
        <div className="col-md-6 mb-4 mb-md-0">
          <img
            src="img/ourservices.png"
            alt="Our Services"
            className="img-fluid rounded shadow"
          />
        </div>

        <div className="col-md-6">
          <h2 className="mb-3">Our Services</h2>
          <p className="text-muted">
          At <strong>EventEase</strong>, we provide complete event planning
          solutions designed to make every occasion memorable and stress-free.
          From small gatherings to grand celebrations, our services are tailored
          to fit your unique needs and vision.
          </p>
          <p className="text-muted">
          Our dedicated team ensures flawless execution by managing venues,
          décor, catering, and entertainment with creativity and professionalism.
          We focus on the details so you can enjoy every special moment.
        </p>
          <button className="btn btn-success mt-3">Explore More</button>
        </div>
      </div>

      <div className="row mt-5">
        <div className="col-md-4 text-center mb-4">
          <img
            src="/img/wedding.jpg"
            alt="Web Development"
            className="img-fluid mb-3"
          />
          <h4>Wedding Planning</h4>
          <p className="text-muted">
            Complete arrangements for venues, catering, décor, photography, and entertainment to make your big day perfect.
          </p>
        </div>
        <div className="col-md-4 text-center mb-4">
          <img
            src="/img/birthday.png"
            alt="Mobile Apps"
            className="img-fluid mb-3"
          />
          <h4>Birthday Parties</h4>
          <p className="text-muted">
           From themed decorations and customized cakes to fun activities and
            entertainment, we make birthdays exciting and memorable for kids and adults alike.
            </p>
        </div>
        <div className="col-md-4 text-center mb-4">
          <img
            src="/img/CorporateEvents.jpg"
            alt="Cloud Solutions"
            className="img-fluid mb-3"
          />
          <h4>Corporate Events</h4>
          <p className="text-muted">
            Whether it’s a conference, seminar, or product launch, we provide professional
             event management with venue setup, audio-visual support, catering, and guest coordination.
          </p>
        </div>
      </div>

      <div className="row mt-4">
        <div className="col-md-4 text-center mb-4">
          <img
            src="/img/Cultural.jpg"
            alt="UI/UX Design"
            className="img-fluid mb-3"
          />
          <h4>Cultural & Community Events</h4>
          <p className="text-muted">
            We organize festivals, exhibitions, school or college functions, and
             community gatherings with proper stage setup, sound systems, and cultural performances.
          </p>
        </div>
        <div className="col-md-4 text-center mb-4">
          <img
            src="/img/PrivateGatherings.jpg"
            alt="Digital Marketing"
            className="img-fluid mb-3"
          />
          <h4>Private Gatherings</h4>
          <p className="text-muted">
            Celebrate anniversaries, family reunions, or house parties with our customized services
             including décor, catering, music, and guest management.
          </p>
        </div>
        <div className="col-md-4 text-center mb-4">
          <img
            src="/img/PrivateGatherings.jpg"
            alt="IT Consulting"
            className="img-fluid mb-3"
          />
          <h4>Photography & Videography</h4>
          <p className="text-muted">
            Capture your precious memories with our professional photographers and videographers who ensure every special moment is beautifully preserved.
          </p>
        </div>
      </div>
    </div>
  )
}

export default Service