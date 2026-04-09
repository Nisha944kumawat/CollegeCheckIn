import React, { useState } from "react";
import "./Advantages.css";

const Advantages = ({setShowForm }) => {
  return (
    <>
      <div className="advantages-section container">
        
        {/* HEADING */}
        <h2 className="adv-heading text-center">
          Real Advantages. Zero Extra Cost.
        </h2>

        {/* TOP BOX */}
        <div
          className="adv-box large-box"
          onClick={() => setShowForm(true)}
        >
          <div className="adv-content">
            <h3>EASY EMI</h3>
            <p>Options for Admission</p>
          </div>

          <div className="arrow-box">
            <span>↗</span>
          </div>
        </div>

        {/* BOTTOM BOXES */}
        <div className="row mt-4">
          
          {/* LEFT */}
          <div className="col-md-6">
            <div
              className="adv-box"
              onClick={() => setShowForm(true)}
            >
              <div className="adv-content">
                <h3>DIRECT MNC ACCESS</h3>
                <p>
                  Access to top HRs and hiring managers for a job opportunity
                </p>
              </div>

              <div className="arrow-box">
                <span>↗</span>
              </div>
            </div>
          </div>

          {/* RIGHT */}
          <div className="col-md-6">
            <div
              className="adv-box"
              onClick={() => setShowForm(true)}
            >
              <div className="adv-content">
                <h3>1 ON 1 CAREER COACHING</h3>
                <p>
                  Increase your chances of being hired with the help of expert
                  coaches
                </p>
              </div>

              <div className="arrow-box">
                <span>↗</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Advantages;