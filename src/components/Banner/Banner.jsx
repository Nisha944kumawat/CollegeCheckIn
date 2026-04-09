import React, { useEffect, useState } from "react";
import "./Banner.css";
import logo from "./logo.png";  // path adjust karo
import LogoSlider from "./LogoSlider";
const logos = Array.from({ length: 12 }, (_, i) =>
  new URL(`./lg${i + 1}.png`, import.meta.url).href
);

const Banner = ({ showForm, setShowForm }) => {
const [name, setName] = useState("");
const [phone, setPhone] = useState("");
const [email, setEmail] = useState("");
  // TIMER
  const [time, setTime] = useState({
    hrs: 11,
    mins: 47,
    secs: 46,
  });
const [collegeOpen, setCollegeOpen] = useState(false);
const [courseOpen, setCourseOpen] = useState(false);

const [selectedCollege, setSelectedCollege] = useState("");
const [selectedCourse, setSelectedCourse] = useState("");

const colleges = [
  "Ug",
  "Pg",
  "Diploma",
  "Certificate"
];

const courses = [
  "MBA",
  "BBA",
  "BCA",
  "M.Sc",
  "M.Com",
  "M.A",
  "BA",
  "B.Com",
  "MCA",
  "Other"
];

const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

useEffect(() => {
  const handleResize = () => {
    setIsMobile(window.innerWidth < 768);
  };
  window.addEventListener("resize", handleResize);
  return () => window.removeEventListener("resize", handleResize);
}, []);
  useEffect(() => {
    const interval = setInterval(() => {
      setTime((prev) => {
        let { hrs, mins, secs } = prev;

        if (secs > 0) secs--;
        else {
          if (mins > 0) {
            mins--;
            secs = 59;
          } else {
            if (hrs > 0) {
              hrs--;
              mins = 59;
              secs = 59;
            }
          }
        }

        return { hrs, mins, secs };
      });
    }, 1000);

    return () => clearInterval(interval);
  }, []);
const handleSubmit = async () => {
const data = {
  name: name,
  email: email,
  phone: phone,
  program: selectedCollege,   // 🔥 ye add kiya
  course: selectedCourse,
  message: "Admission enquiry",
  query_for: "Admission"
};

  try {
    const res = await fetch("https://admin.collegecheckin.com/api/v1/home/contact", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(data)
    });

    const result = await res.json();
    console.log(result);

    if(result.success){
      alert("Form submitted successfully ✅");
    } else {
      alert(result.message);
    }

  } catch (error) {
    console.error(error);
    alert("Error submitting form ❌");
  }
};
  return (
    <>
    {/* MODAL FORM */}
    {showForm && (
    <section className="banner">
      <div className="container">
            {/* ✅ CLOSE BUTTON YAHA ADD KARO */}
    <button className="close-btns" onClick={() => setShowForm(false)}>
      &times;
    </button>
        <div className="row align-items-center gy-4">

          {/* LEFT SIDE */}
          <div className="col-lg-6 banner-left">

            <h3 className="logo-text">
            <img src={logo} alt="College Check In" className="logo-img" />
            </h3>

            <h1>
              Get <span className="italic">online degree</span> from
              <br />
              a top university
            </h1>

            <p className="naac">ONLY NAAC A+ UNIVERSITIES</p>

            <div className="timer">
                          <div className="time-box">
                <div>
                  <span>{String(time.hrs).padStart(2, "0")}</span>
                  <p>HRS</p>
                </div>
                <div>
                  <span>{String(time.mins).padStart(2, "0")}</span>
                  <p>MINS</p>
                </div>
                <div>
                  <span>{String(time.secs).padStart(2, "0")}</span>
                  <p>SECS</p>
                </div>
              </div>
              <p className="timer-title">Application closes in</p>
            </div>

           <button 
                  className="register-btn" 
                    onClick={() => window.location.href = "tel:9950000686"}
>
                     Get Free Counseling →
            </button>
          </div>

{/* RIGHT SIDE FORM */}
<div className="col-lg-6">
  <div className="form-box">

    <h4>Admission Open for 2026</h4>

    <input type="text" placeholder="Your Name"  value={name}
  onChange={(e) => setName(e.target.value)} 
    className={name ? "filled-input" : ""}
  />
    <input type="text" placeholder="Enter your mobile number"  value={phone}
  onChange={(e) => setPhone(e.target.value)}
    className={phone ? "filled-input" : ""}
  />
  <input 
  type="email" 
  placeholder="Enter your email" 
  value={email}
  onChange={(e) => setEmail(e.target.value)}
  className={email ? "filled-input" : ""}
/>


{/* ===== PROGRAM DROPDOWN ===== */}
<div className={`custom-dropdown ${collegeOpen ? "active" : ""}`}>

  {/* CLICK AREA */}
  <div
    className={`dropdown-selected ${selectedCollege ? "filled" : ""}`}
    onClick={() => {
      setCollegeOpen(!collegeOpen);
      setCourseOpen(false); // optional
    }}
  >
    {selectedCollege || "Select Program"}
  </div>

  {/* DROPDOWN LIST */}
  {collegeOpen && (
    <ul className="dropdown-list">
      {colleges.map((item, index) => (
        <li
          key={index}
          onClick={() => {
            setSelectedCollege(item);
            setCollegeOpen(false);
          }}
        >
          {item}
        </li>
      ))}
    </ul>
  )}
</div>


{/* ===== COURSE DROPDOWN ===== */}
<div className={`custom-dropdown ${courseOpen ? "active" : ""}`}>

  <div
    className={`dropdown-selected ${selectedCourse ? "filled" : ""}`}
    onClick={() => {
      setCourseOpen(!courseOpen);
      setCollegeOpen(false); // optional
    }}
  >
    {selectedCourse || "Select Course"}
  </div>

  {courseOpen && (
    <ul className="dropdown-list">
      {courses.map((item, index) => (
        <li
          key={index}
          onClick={() => {
            setSelectedCourse(item);
            setCourseOpen(false);
          }}
        >
          {item}
        </li>
      ))}
    </ul>
  )}
</div>

    <button className="submit-btn" onClick={handleSubmit}>Submit</button>


<p className="form-terms">
  By filling this form, you agree to the <span>College Check In T&C</span> and <span>Privacy Policy</span>
</p>

  </div>
</div>

</div>
      </div>

    </section>
    )}
    </>
  );
};

export default Banner;