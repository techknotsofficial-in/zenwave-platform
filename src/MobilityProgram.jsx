import React, { useEffect, useState, useRef } from "react";
import "./MobilityProgram.css";

const MobilityProgram = () => {
  const [showForm, setShowForm] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState({ type: "", message: "" });
  const form = useRef();
  const whatsappPhone =
    import.meta.env.VITE_WHATSAPP_PHONE ||
    import.meta.env.REACT_APP_WHATSAPP_PHONE;

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        setShowForm(false);
      }
    };

    if (showForm) {
      window.addEventListener("keydown", onKeyDown);
    }

    return () => window.removeEventListener("keydown", onKeyDown);
  }, [showForm]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isSubmitting) return;

    if (!whatsappPhone) {
      setSubmitStatus({
        type: "error",
        message: "WhatsApp configuration missing. Please contact support.",
      });
      return;
    }
    setSubmitStatus({ type: "", message: "" });
    setIsSubmitting(true);
    const payload = {
      name: form.current.name.value,
      phone: form.current.phone.value,
      email: form.current.email.value,
      college: form.current.college.value,
      department: form.current.department.value,
      year: form.current.year.value,
      interest: form.current.interest.value,
      batch: form.current.batch.value,
      message: form.current.message.value,
    };

    // Save to Google Sheet
    fetch(sheetWebhookUrl, {
      method: "POST",
      headers: {
        "Content-Type": "text/plain;charset=utf-8",
      },
      body: JSON.stringify(payload),
    })
      .then((response) => {
        if (!response.ok) {
          throw new Error("Sheet save failed.");
        }
        setSubmitStatus({
          type: "success",
          message: "Enquiry saved successfully.",
        });

        // WhatsApp Redirect
        const message = `Hi, I'm interested in the Mobility Program.
Name: ${payload.name}
College: ${payload.college}`;

        window.open(`https://wa.me/${whatsappPhone}?text=${encodeURIComponent(message)}`);
        setShowForm(false);
      })
      .catch(() => {
        setSubmitStatus({
          type: "error",
          message: "Failed to save in sheet. Please try again.",
        });
      })
      .finally(() => {
        setIsSubmitting(false);
      });
  };

  const learnItems = [
    {
      title: "IoT Systems (Real Devices)",
      description:
        "Build and test IoT circuits with sensors, microcontrollers, and live device communication.",
      image:
        "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=900&q=80",
    },
    {
      title: "Robotics Programming",
      description:
        "Program robot behaviors, control motors, and create autonomous task workflows.",
      image:
        "https://images.unsplash.com/photo-1561144257-e32e8efc6c4f?auto=format&fit=crop&w=900&q=80",
    },
    {
      title: "AI Integration",
      description:
        "Integrate practical AI models into hardware and software projects for intelligent features.",
      image:
        "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=900&q=80",
    },
    {
      title: "Mini Projects",
      description:
        "Work in teams to ship project prototypes that combine coding, electronics, and problem-solving.",
      image:
        "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=900&q=80",
    },
    {
      title: "Industry Exposure",
      description:
        "Get mentorship and real-world insights into how tech teams build and deploy solutions.",
      image:
        "https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?auto=format&fit=crop&w=900&q=80",
    },
  ];

  const whyJoinItems = [
    {
      title: "Hands-on Projects",
      description:
        "Build practical solutions from day one and convert concepts into working prototypes.",
      image:
        "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=900&q=80",
    },
    {
      title: "Real Hardware",
      description:
        "Work directly with sensors, boards, and robotic components instead of only simulations.",
      image:
        "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=900&q=80",
    },
    {
      title: "Certification",
      description:
        "Earn a recognized program certificate that strengthens your internship and job profile.",
      image:
        "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=900&q=80",
    },
    {
      title: "Networking",
      description:
        "Connect with peers, mentors, and industry professionals to grow your tech network.",
      image:
        "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=900&q=80",
    },
    {
      title: "Career Boost",
      description:
        "Gain portfolio-ready project experience and confidence for interviews and opportunities.",
      image:
        "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=900&q=80",
    },
  ];
  const heroImage =
    "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1200&q=80";
  const sheetWebhookUrl =
    "https://script.google.com/macros/s/AKfycbxlgjZFNa-NAZ8n87dAwdSQgyzGRS4N1pdUCnqR-7BGTCsMfHGAkXLQtzoaGjibP12AEg/exec";

  return (
    <div className="mobility-program-container">

      {/* 🔥 HERO */}
      <section className="mobility-hero">
        <div className="mobility-hero-layout">
          <div className="mobility-hero-content">
            <h1>Build. Explore. Level Up 🚀</h1>
            <p>
              Join our hands-on tech mobility program in Bangalore.
              Learn IoT, Robotics & AI with real-world exposure.
            </p>

            <div className="hero-btns">
              <button className="mobility-btn" onClick={() => setShowForm(true)}>
                Join Upcoming Batch
              </button>
              <button className="mobility-btn secondary" type="button">Explore Program</button>
            </div>
          </div>
          <div className="mobility-hero-image-wrap">
            <img
              src={heroImage}
              alt="Students learning robotics and mobility technology"
              className="mobility-hero-image"
            />
          </div>
        </div>
      </section>

      {/* ⚡ UPCOMING BATCH */}
      <section className="batch">
        <h2>🔥 Upcoming Batch</h2>

        <div className="batch-card">
          <p>🎓 Limited Seats Available</p>
          <p>📍 Bangalore + Mysore Experience</p>
          <p>⏳ Duration: 5 Days</p>

          <button className="mobility-btn" onClick={() => setShowForm(true)}>
            Reserve Your Spot
          </button>
        </div>
      </section>

      {/* 🧠 WHAT YOU'LL LEARN */}
      <section className="learn">
        <h2>What You'll Learn</h2>

        <div className="learn-grid">
          {learnItems.map((item) => (
            <div key={item.title} className="learn-card">
              <img
                src={item.image}
                alt={item.title}
                className="learn-card-image"
                loading="lazy"
              />
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 🌍 EXPERIENCE */}
      <section className="experience">
        <h2>Not Just Learning… It’s an Experience 🌍</h2>
        <p>
          Explore Bangalore’s tech culture + iconic places while building real skills.
        </p>
      </section>

      {/* 🏆 WHY JOIN */}
      <section className="why">
        <h2>Why Join?</h2>

        <div className="why-grid">
          {whyJoinItems.map((item) => (
            <div key={item.title} className="why-card">
              <img
                src={item.image}
                alt={item.title}
                className="why-card-image"
                loading="lazy"
              />
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 📞 CTA */}
      <section className="cta">
        <h2>Ready to Upgrade Your Skills?</h2>
        <button className="mobility-btn" onClick={() => setShowForm(true)}>
          Join Upcoming Batch 🚀
        </button>
      </section>

      {/* 🧾 MODAL FORM */}
      {showForm && (
        <div className="modal" role="dialog" aria-modal="true" aria-label="Join upcoming batch form">
          <div className="modal-content">
            <button
              className="close"
              type="button"
              aria-label="Close form"
              onClick={() => {
                setShowForm(false);
                setSubmitStatus({ type: "", message: "" });
              }}
            >
              ✖
            </button>

            <form ref={form} onSubmit={handleSubmit} className="form">

              <h2>Join Upcoming Batch 🚀</h2>

              <input name="name" placeholder="Full Name" aria-label="Full Name" required />
              <input
                name="phone"
                type="tel"
                placeholder="WhatsApp Number"
                aria-label="WhatsApp Number"
                pattern="[0-9]{10,15}"
                title="Enter a valid phone number (10 to 15 digits)"
                required
              />
              <input name="email" type="email" placeholder="Email" aria-label="Email" required />

              <input name="college" placeholder="College Name" aria-label="College Name" required />

              <select name="department" aria-label="Department" required>
                <option value="">Select Department</option>
                <option>Computer Science Engineering (CSE)</option>
                <option>Information Science / Information Technology (ISE/IT)</option>
                <option>Electronics and Communication Engineering (ECE)</option>
                <option>Electrical and Electronics Engineering (EEE)</option>
                <option>Mechanical Engineering</option>
                <option>Civil Engineering</option>
                <option>Aeronautical / Aerospace Engineering</option>
                <option>Artificial Intelligence & Data Science</option>
                <option>Biotechnology Engineering</option>
                <option>Chemical Engineering</option>
                <option>BSc Computer Science</option>
                <option>BSc Mathematics</option>
                <option>BSc Physics</option>
                <option>BSc Electronics</option>
                <option>BA English</option>
                <option>BA Economics</option>
                <option>BA Psychology</option>
                <option>BA Sociology</option>
                <option>BA History / Political Science</option>
                <option>BCom</option>
                <option>BBA</option>
                <option>Other</option>
              </select>

              <select name="year" aria-label="Year">
                <option>1st Year</option>
                <option>2nd Year</option>
                <option>3rd Year</option>
                <option>Final Year</option>
              </select>

              <select name="interest" aria-label="Area of Interest">
                <option>IoT</option>
                <option>Robotics</option>
                <option>AI</option>
                <option>Full Program</option>
              </select>

              <select name="batch" aria-label="Preferred Batch">
                <option>Next Available</option>
                <option>This Month</option>
                <option>Later</option>
              </select>

              <textarea name="message" placeholder="Any questions?" aria-label="Questions" />

              <button type="submit" disabled={isSubmitting}>
                {isSubmitting ? "Submitting..." : "Submit Enquiry"}
              </button>
              {submitStatus.message && (
                <p className={`form-status ${submitStatus.type}`}>
                  {submitStatus.message}
                </p>
              )}

            </form>
          </div>
        </div>
      )}

    </div>
  );
};

export default MobilityProgram;