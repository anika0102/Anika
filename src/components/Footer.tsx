import React, { useEffect, useState } from "react";
import { links } from "../data/portfolio";
import "../assets/styles/Footer.scss";

const laTime = () =>
  new Intl.DateTimeFormat("en-US", {
    timeZone: "America/Los_Angeles",
    hour: "numeric",
    minute: "2-digit",
  }).format(new Date());

function Footer() {
  const [time, setTime] = useState(laTime);

  useEffect(() => {
    const id = setInterval(() => setTime(laTime()), 30_000);
    return () => clearInterval(id);
  }, []);

  return (
    <footer className="footer">
      <p className="wrap footer-note">
        Thanks for scrolling all the way down; your attention span has officially beaten the algorithm.{" "}
        Let’s{" "}
        <a href={links.calendly} target="_blank" rel="noreferrer">
          grab a virtual coffee
        </a>{" "}
        or chat about what you’re building.
      </p>
      <div className="wrap footer-inner">
        <span>© {new Date().getFullYear()} Anika Verma</span>
        <span className="footer-mid">
          <span className="status-dot" /> United States · {time} PT
        </span>
        <span className="footer-right">
          <a href="#top">Back to top ↑</a>
        </span>
      </div>
    </footer>
  );
}

export default Footer;
