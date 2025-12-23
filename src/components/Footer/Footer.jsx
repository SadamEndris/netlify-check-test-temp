// Importing React library to create a functional component

// Importing icons from Material-UI
import FacebookOutlinedIcon from "@mui/icons-material/FacebookOutlined";
import InstagramIcon from "@mui/icons-material/Instagram";
import YouTubeIcon from "@mui/icons-material/YouTube";

// Importing the CSS file for styling the footer
import "./footer.css";

// Functional component for rendering the footer
const Footer = () => {
  return (
    // Outer container for the entire footer
    <div className="footer_outer_container">
      {/* Inner container to hold all footer content */}
      <div className="footer_inner_container">
        {/* Section for social media icons */}
        <div className="footer_icons">
          <FacebookOutlinedIcon /> {/* Facebook icon */}
          <InstagramIcon /> {/* Instagram icon */}
          <YouTubeIcon /> {/* YouTube icon */}
        </div>

        {/* Section for footer links, divided into multiple columns */}
        <div className="footer_data">
          {/* First column with some links */}
          <div>
            <ul>
              <li>Audio Description</li>
              <li>Investor Relations</li>
              <li>Legal Notice</li>
            </ul>
          </div>

          {/* Second column with more links */}
          <div>
            <ul>
              <li>Help Center</li>
              <li>Jobs</li>
              <li>Cookie Preferences</li>
            </ul>
          </div>

          {/* Third column with more links */}
          <div>
            <ul>
              <li>Gift Cards</li>
              <li>Terms of Use</li>
              <li>Corporate Information</li>
            </ul>
          </div>

          {/* Fourth column with more links */}
          <div>
            <ul>
              <li>Media Center</li>
              <li>Privacy</li>
              <li>Contact Us</li>
            </ul>
          </div>
        </div>

        {/* Section for displaying the service code */}
        <div className="service_code">
          <p>Service Code</p>
        </div>

        {/* Copyright information */}
        <div className="copy-write">&copy; 1997-2024 Netflix, Inc.</div>
      </div>
    </div>
  );
};

// Exporting the Footer component for use in other parts of the application
export default Footer;
