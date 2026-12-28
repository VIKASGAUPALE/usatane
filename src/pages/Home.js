import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./Home.css";

const Home = () => {
  
  const heroImages = [
    "/images/slider1.jpeg",
    "/images/slider3.jpeg",
    "/images/slider2.jpeg",
  ];

  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroImages.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [heroImages.length]);

  // ग्रामपंचायतचे स्थानिक पदाधिकारी
  const localLeaders = [
    {
      name: "श्री. शिवाजी बाळाराम पाटील",
      position: "सरपंच",
      photo: "/images/sarpanch.jpeg",
      className: "sarpanch-card",
    },
    {
      name: "सौ. नीलिमा योगेश माढवी ",
      position: "उपसरपंच",
      photo: "/images/upsarpanch.jpeg",
      className: "upsarpanch-card",
    },
    {
      name: "श्री. प्रदीप भास्कर केदार ",
      position: "ग्रामपंचायत अधिकारी",
      photo: "/images/sachiv.jpeg",
      className: "sachiv-card",
    },
  ];

  // राज्य स्तराचे माननीय मंत्री व पदाधिकारी
  const stateLeaders = [
    {
      name: "देवेंद्र फडणवीस",
      position: "माननीय मुख्यमंत्री",
      photo: "/images/cm.jpg",
    },
    {
      name: "एकनाथ शिंदे",
      position: "माननीय उपमुख्यमंत्री",
      photo: "/images/eknath.jpg",
    },
    {
      name: "सुनेत्रा अजित पवार",
      position: "माननीय उपमुख्यमंत्री",
      photo: "/images/sunetra.jpeg",
    },
    {
      name: "योगेश कदम",
      position: "माननीय मंत्री, पर्यावरण व पर्यटन",
      photo: "/images/yogesh.jpeg",
    },
    {
      name: "जयकुमार गोरे",
      position: "माननीय मंत्री, ग्रामविकास",
      photo: "/images/gore.jpg",
    },
  ];

  const members = [
    { sr: 1, name: "सौ. करिश्मा किरण पाटील" },
    { sr: 2, name: "सौ. आरती हरिदाश पाटील" },
    { sr: 3, name: "श्रीम. रंगुबाई विष्णू पाटील" },
    { sr: 4, name: "श्री सदाशिव बाळकृष्ण पाटील" },
    
    { sr: 5, name: "सौ. पूजा प्रकाश पाटील" },
    
    
  ];

  const SafeImage = ({ src, alt }) => {
    const fallback = "/images/sj1.jpg";
    const [img, setImg] = useState(src);

    return (
      <img
        src={img}
        alt={alt}
        onError={() => setImg(fallback)}
        style={{ width: "100%", height: "100%", objectFit: "cover" }}
        width="300"
        height="300"
        loading="lazy"
        decoding="async"
      />
    );
  };

  return (
    <div className="home-container">
      {/* Marquee */}
      <div className="marquee-wrapper">
        <div className="marquee">
          ग्रामपंचायत उसाटणे | पंचायत समिती अंबरनाथ, जि. ठाणे | संपर्क: 9082444299
        </div>
      </div>

      {/* Hero Section */}
      <section className="hero">
        {heroImages.map((img, i) => (
          <div
            key={i}
            className={`hero-slide ${currentSlide === i ? "active" : ""}`}
            style={{ backgroundImage: `url(${img})` }}
          />
        ))}
        <div className="hero-overlay">
          <div className="hero-content">
            <h1>ग्रामपंचायत उसाटणे</h1>
            <p>आमच्या गावाचा सर्वांगीण विकास हेच आमचे ध्येय!</p>
            <Link to="/aboutus" className="hero-btn">अधिक माहिती</Link>
          </div>
        </div>
      </section>

      {/* मुख्य सेक्शन */}
      <section className="section leaders-section">
        

        {/* राज्य स्तराचे माननीय मंत्री व पदाधिकारी */}
        <h2 className="state-title">माननीय मंत्री व पदाधिकारी</h2>
        <div className="leaders-grid state-leaders-grid">
          {stateLeaders.map((leader, i) => (
            <div key={i} className="leader-card state-leader">
              <div className="leader-img">
                <SafeImage src={leader.photo} alt={leader.position} />
              </div>
              <h3>{leader.position}</h3>
              <p>{leader.name}</p>
            </div>
          ))}
        </div>

        {/* ग्रामपंचायत प्रतिनिधी + सदस्य table */}
        <div className="local-leaders-and-table">
          {/* ग्रामपंचायतचे स्थानिक पदाधिकारी */}
          <div className="local-leaders">
            {localLeaders.map((leader, i) => (
              <div key={i} className={`leader-card ${leader.className}`}>
                <div className="leader-img">
                  <SafeImage src={leader.photo} alt={leader.position} />
                </div>
                <h3>{leader.position}</h3>
                <p>{leader.name}</p>
              </div>
            ))}
          </div>

          {/* सदस्यांची यादी (table) */}
          <div className="members-table-container">
            <h3 className="subtitle">ग्रामपंचायत सदस्य</h3>
            <table>
              <thead>
                <tr>
                  <th>अ.क्र.</th>
                  <th>नाव</th>
                  <th>पद</th>
                </tr>
              </thead>
              <tbody>
                {members.map((member) => (
                  <tr key={member.sr}>
                    <td>{member.sr}</td>
                    <td>{member.name}</td>
                    <td>सदस्य</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* आमची दृष्टी */}
        <div className="vision-section">
          <h2 className="title">आमची दृष्टी</h2>
          <div className="vision-grid">
            <div className="vision-card">
              <span className="vision-icon">💡</span>
              <h3>डिजिटल ग्राम</h3>
              <p>ग्रामपंचायतीचे कामकाज पारदर्शक आणि डिजिटल माध्यमांतून चालवणे.</p>
            </div>
            <div className="vision-card">
              <span className="vision-icon">🌿</span>
              <h3>पर्यावरण पूरक विकास</h3>
              <p>गावातील स्वच्छता, पाणी व्यवस्थापन आणि नैसर्गिक संसाधनांचे संरक्षण करणे.</p>
            </div>
            <div className="vision-card">
              <span className="vision-icon">🤝</span>
              <h3>युवा आणि महिला सबलीकरण</h3>
              <p>शिक्षण, आरोग्य आणि रोजगाराच्या संधी उपलब्ध करून तरुण आणि महिलांना सशक्त करणे.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="map-section">
        <h2 className="map-title">📍 ग्रामपंचायत उसाटणे – स्थान</h2>
        <p className="map-subtitle">ग्रामपंचायत उसाटणे, तालुका अंबरनाथ, जिल्हा ठाणे</p>
        <div className="map-container">
          <iframe
            title="ghonsai Location"
            src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d1914.323268696915!2d73.123628!3d19.118871!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7eae54f1b555b%3A0x67129fe05a43db1f!2sUsatane%2C%20Maharashtra%2C%20India!5e1!3m2!1sen!2sus!4v1774482842150!5m2!1sen!2sus"
            width="100%"
            height="450"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </section>
    </div>
  );
};

export default Home;