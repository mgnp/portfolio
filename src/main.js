
document.addEventListener("DOMContentLoaded", () => {
  // ===== PDF Resume Download =====
  const downloadResumeBtn = document.getElementById("downloadResume");
  if (downloadResumeBtn) {
    downloadResumeBtn.addEventListener("click", (e) => {
      e.preventDefault();
      generateAndDownloadPDF();
    });
  }

  function generateAndDownloadPDF() {
    // Load jsPDF library
    const script = document.createElement("script");
    script.src = "https://cdnjs.cloudflare.com/ajax/libs/html2pdf.js/0.10.1/html2pdf.bundle.min.js";
    document.head.appendChild(script);

    script.onload = () => {
      const element = document.createElement("div");
      element.innerHTML = `
        <div style="font-family: Arial, sans-serif; padding: 40px; line-height: 1.6; color: #333;">
          <div style="text-align: center; margin-bottom: 30px;">
            <h1 style="margin: 0; font-size: 32px; color: #d4a574;">Gopi Naga Prasad Marabattina</h1>
            <p style="margin: 5px 0; font-size: 14px; color: #666;">Software Developer | IT Support Engineer</p>
            <p style="margin: 5px 0; font-size: 12px;">
              📧 gopinagaprasadmarabattina@gmail.com | 
              🔗 linkedin.com/in/gopinagaprasadmarabattina | 
              📍 Sullurpeta, AP, India
            </p>
          </div>

          <div style="margin-bottom: 25px; border-bottom: 2px solid #d4a574; padding-bottom: 10px;">
            <h2 style="margin: 0; font-size: 16px; color: #0f0a05;">PROFESSIONAL SUMMARY</h2>
          </div>
          <p style="margin: 0 0 20px 0; font-size: 12px; text-align: justify;">
            Aspiring Software Developer with 1+ year of IT Operations experience at NeoLync Telecommunications. 
            Skilled in system monitoring, incident response, and transitioning technical operations knowledge into clean, 
            maintainable code. Master's degree holder with expertise in Python, web development, and machine learning. 
            Calm under pressure, detail-oriented, and committed to continuous learning.
          </p>

          <div style="margin-bottom: 25px; border-bottom: 2px solid #d4a574; padding-bottom: 10px;">
            <h2 style="margin: 0; font-size: 16px; color: #0f0a05;">EXPERIENCE</h2>
          </div>
          <div style="margin-bottom: 15px;">
            <h3 style="margin: 0; font-size: 13px; font-weight: bold;">Graduate Engineer Trainee – IT</h3>
            <p style="margin: 2px 0; font-size: 11px; color: #666;">NeoLync Telecommunications Pvt. Ltd. | Oct 2024 – Nov 2025</p>
            <ul style="margin: 8px 0; padding-left: 20px; font-size: 11px;">
              <li>Monitored MES performance and system health ensuring uninterrupted production operations</li>
              <li>Diagnosed and resolved system issues reducing downtime through proactive troubleshooting</li>
              <li>Provided L1 support via physical and phone-based user troubleshooting</li>
              <li>Performed updates, patches, and regular system maintenance tasks</li>
              <li>Managed IT assets and user account permissions ensuring secure access</li>
              <li>Coordinated with cross-functional teams to resolve issues and improve workflows</li>
            </ul>
          </div>

          <div style="margin-bottom: 25px; border-bottom: 2px solid #d4a574; padding-bottom: 10px;">
            <h2 style="margin: 0; font-size: 16px; color: #0f0a05;">SKILLS</h2>
          </div>
          <div style="font-size: 11px; margin-bottom: 15px;">
            <p style="margin: 5px 0;"><strong>Programming & Web:</strong> Python, HTML, CSS, JavaScript, VS Code, Git & GitHub</p>
            <p style="margin: 5px 0;"><strong>Software Development:</strong> Web Apps, Problem Solving, Debugging, Clean Code, Version Control</p>
            <p style="margin: 5px 0;"><strong>IT Operations:</strong> System Monitoring, MES Monitoring, Incident Analysis, Asset Management, User Support</p>
            <p style="margin: 5px 0;"><strong>Networking:</strong> LAN/WAN, Routing & Switching, VLANs, TCP/IP, DNS, DHCP, IPv4/IPv6</p>
          </div>

          <div style="margin-bottom: 25px; border-bottom: 2px solid #d4a574; padding-bottom: 10px;">
            <h2 style="margin: 0; font-size: 16px; color: #0f0a05;">PROJECTS</h2>
          </div>
          <div style="font-size: 11px; margin-bottom: 10px;">
            <p style="margin: 5px 0;"><strong>Diabetes Prediction ML Model</strong> – Python, Pandas, Scikit-Learn</p>
            <p style="margin: 2px 0 8px 0;">Built classification model predicting diabetes likelihood from health parameters with data cleaning and model evaluation.</p>
            
            <p style="margin: 5px 0;"><strong>Multiple Disease Prediction System</strong> – Python, Streamlit</p>
            <p style="margin: 2px 0 8px 0;">Developed system predicting multiple diseases based on user inputs combining ML models behind simple interface.</p>
            
            <p style="margin: 5px 0;"><strong>Personal Portfolio Website</strong> – HTML, CSS, JavaScript</p>
            <p style="margin: 2px 0;">Modern portfolio using CSS variables, animations, scroll effects, and advanced interactivity.</p>
          </div>

          <div style="margin-bottom: 25px; border-bottom: 2px solid #d4a574; padding-bottom: 10px;">
            <h2 style="margin: 0; font-size: 16px; color: #0f0a05;">EDUCATION</h2>
          </div>
          <div style="font-size: 11px;">
            <p style="margin: 5px 0;"><strong>MCA – Master of Computer Applications</strong></p>
            <p style="margin: 2px 0 8px 0;">Narayana Engineering College, Gudur | CGPA: 8.19 | 2021 – 2023</p>
            
            <p style="margin: 5px 0;"><strong>B.Com (Computer Applications)</strong></p>
            <p style="margin: 2px 0 8px 0;">SVSCC Government Degree College, Sullurpet | CGPA: 7.87 | 2018 – 2021</p>
          </div>

          <div style="text-align: center; margin-top: 30px; font-size: 10px; color: #999;">
            <p>Generated on ${new Date().toLocaleDateString()} | www.gopinagaprasadmarabattina.github.io/portfolio</p>
          </div>
        </div>
      `;

      const opt = {
        margin: 10,
        filename: "Gopi_Naga_Prasad_Resume.pdf",
        image: { type: "jpeg", quality: 0.98 },
        html2canvas: { scale: 2 },
        jsPDF: { unit: "mm", format: "a4", orientation: "portrait" }
      };

      html2pdf().set(opt).from(element).save();
    };
  }
  
  // ===== Mobile nav toggle =====
  const menuToggle = document.getElementById("menuToggle");
  const navbar = document.getElementById("navbar");
  const navLinks = document.getElementById("navLinks");

  menuToggle?.addEventListener("click", () => {
    navbar.classList.toggle("nav-open");
  });

  navLinks?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navbar.classList.remove("nav-open");
    });
  });

  // ===== Smooth scroll spy for active nav link =====
  const sections = document.querySelectorAll("section[id]");
  const navItems = document.querySelectorAll(".nav-links a");

  const observerOptions = {
    threshold: [0.2, 0.5],
    rootMargin: "-50% 0px -50% 0px"
  };

  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        navItems.forEach((item) => {
          item.style.color = item.getAttribute("href") === `#${entry.target.id}` 
            ? "var(--accent)" 
            : "var(--text-muted)";
        });
      }
    });
  }, observerOptions);

  sections.forEach((section) => sectionObserver.observe(section));

  // ===== Dynamic year =====
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // ===== Role rotator =====
  const roles = [
    "an aspiring Software Developer",
    "an IT Support Engineer with dev ambitions",
    "someone who enjoys debugging calmly",
    "a quick learner who likes clean code",
    "a problem solver at heart"
  ];
  const roleSpan = document.getElementById("roleRotator");
  let roleIndex = 0;

  function updateRole() {
    if (!roleSpan) return;
    roleSpan.textContent = roles[roleIndex];
    roleIndex = (roleIndex + 1) % roles.length;
  }
  updateRole();
  setInterval(updateRole, 3000);

  // ===== Scroll reveal with stagger =====
  const revealEls = document.querySelectorAll(".reveal");
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );

  revealEls.forEach((el) => revealObserver.observe(el));

  // ===== Animate skill bars =====
  const skillBars = document.querySelectorAll(".skill-bar-fill");
  const skillsObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const target = entry.target;
          const level = target.getAttribute("data-skill-level") || 0;
          target.style.width = level + "%";
          skillsObserver.unobserve(target);
        }
      });
    },
    { threshold: 0.4 }
  );
  skillBars.forEach((bar) => skillsObserver.observe(bar));

  // ===== Parallax effect on scroll =====
  window.addEventListener("scroll", () => {
    const scrollY = window.scrollY;
    const parallaxEls = document.querySelectorAll("[data-parallax]");
    parallaxEls.forEach((el) => {
      const offset = scrollY * 0.5;
      el.style.transform = `translateY(${offset}px)`;
    });
  });
});
