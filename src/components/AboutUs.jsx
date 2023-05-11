import React, { useState } from "react";
import { Tab, Tabs, TabList, TabPanel } from "react-tabs";
// import "./About.scss";
import {
  RiBook2Line,
  RiFileTextLine,
  RiBarChartHorizontalLine,
} from "react-icons/ri";
import {
  TiDocumentText,
  TiBrush,
  IoIosPeople,
  BsBarChartFill,
  TbHorseToy,
  SiSoundcharts,
} from "react-icons/all";
import {
  FaCheckCircle,
  FaHandshake,
  FaLightbulb,
  FaUserTie,
} from "react-icons/fa";
// import { RiChartBar2Line } from "react-icons/ri";

const About = () => {
  const tabs = [
    {
      title: "Who we are",
      content:
        "Tip Top Consultancy Group was founded in 1995 with the goal of helping businesses achieve success through expert consulting services. Since then, we have worked with companies of all sizes and across a variety of industries to improve their operations, increase their profitability, and drive growth.",
    },
    {
      title: "What  we value",
      content:
        "Our team of experts has extensive experience and a proven track record of success in the consulting industry. We are committed to providing our clients with the highest level of service and delivering results that exceed their expectations.",
    },
    {
      title: "Our Approach",
      content:
        "At Tip Top Consultancy Group, we believe that every business is unique and requires a tailored approach to achieve success. We work closely with our clients to understand their specific needs and develop customized solutions that address their challenges and opportunities.",
    },
  ];

  const [activeTab, setActiveTab] = useState(0);

  const handleTabClick = (tabIndex) => {
    setActiveTab(tabIndex);
  };

  return (
    <section className="about">
      <div className="container">
        <Tabs
          className="about__tabs"
          selectedIndex={activeTab}
          onSelect={(index) => handleTabClick(index)}
        >
          <TabList className="about__tab-list">
            {tabs.map((tab, index) => (
              <Tab
                key={index}
                className={`about__tab ${
                  activeTab === index ? "about__tab--active" : ""
                }`}
              >
                {tab.title}
              </Tab>
            ))}
          </TabList>
          <TabPanel className="about__tab-panel">
            <div className="about__content">
              <div className="about__text">
                <div className="tabs">
                  <h2>About Us</h2>
                  <p>
                    We are Tip Top Suppliers, a company dedicated to providing
                    high-quality educational materials and services. Our mission
                    is to help educators and parents inspire the next generation
                    of learners.
                  </p>
                  <div className="tabs_cards">
                    <div className="">
                      <RiBook2Line className="icon" />
                      <h3>Books</h3>
                      <p>
                        We offer a wide range of books for students of all ages,
                        covering various subjects and topics. Our books are
                        authored by experienced writers and are designed to
                        engage and inspire learners.
                      </p>
                    </div>
                    <div className="">
                      <RiFileTextLine className="icon" />
                      <h3>Workbooks</h3>
                      <p>
                        Our workbooks are designed to help students practice and
                        master key concepts in various subjects. They include
                        exercises, activities, and assessments to reinforce
                        learning and improve comprehension.
                      </p>
                    </div>
                    <div className="">
                      <SiSoundcharts className="icon" />
                      <h3>Charts</h3>
                      <p>
                        We offer a variety of charts and posters that are
                        visually appealing and informative. They cover various
                        topics and subjects and are designed to help students
                        retain and apply key concepts.
                      </p>
                    </div>
                    <div className="">
                      <TbHorseToy className="icon" />
                      <h3>Toys</h3>
                      <p>
                        Our educational toys are designed to engage and inspire
                        young learners. They promote hands-on learning and
                        encourage exploration and experimentation. They are also
                        designed to be fun and entertaining.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              {/* <div className="about__image">
                <img
                  src="https://res.cloudinary.com/nrob/image/upload/v1683698682/tip%20top%20consultancy/fr70ie1tparva35opik8.jpg"
                  alt="image of the section"
                />
              </div> */}
            </div>
          </TabPanel>
          <TabPanel className="about__tab-panel">
            <div className="about__content">
              <div className="about__text">
                <div className="tabs">
                  <h2>Our Unique Value Proposition</h2>
                  <ul>
                    <li>
                      <FaCheckCircle className="icon" /> We're committed to
                      understanding your needs
                    </li>
                    <li>
                      <FaCheckCircle className="icon" /> Our materials are
                      up-to-date and authored by experienced writers
                    </li>
                    <li>
                      <FaCheckCircle className="icon" /> Our editors ensure that
                      you get the very best
                    </li>
                    <li>
                      <FaCheckCircle className="icon" /> We offer a range of
                      exciting workbooks, coloring books, readers, charts, toys,
                      and education consultancy services
                    </li>
                    <li>
                      <FaCheckCircle className="icon" /> Our products and
                      services are unparalleled in the industry
                    </li>
                  </ul>
                </div>
              </div>
              {/* <div className="about__image">
                <img
                  src="https://res.cloudinary.com/nrob/image/upload/v1683698682/tip%20top%20consultancy/fr70ie1tparva35opik8.jpg"
                  alt="image of the section"
                />
              </div> */}
            </div>
          </TabPanel>

          <TabPanel className="about__tab-panel">
            <div className="about__content">
              <div className="about__text">
                <div className="tabs">
                  <h2>Our Approach</h2>
                  <p>
                    At Tip Top Suppliers, we take a personalized approach to
                    each project, working closely with clients to develop
                    tailored solutions. Our commitment to building long-term
                    relationships and delivering exceptional results is
                    reflected in everything we do. With a collaborative approach
                    and a focus on excellence, we strive to exceed our clients'
                    expectations.
                  </p>
                  <div className="tabs_cards">
                    <div className="card">
                      <FaHandshake className="icon" />
                      <h3>Collaboration</h3>
                      <p>
                        We work closely with our clients to understand their
                        needs and goals, and collaborate with them to develop
                        customized solutions.
                      </p>
                    </div>
                    <div className="card">
                      <FaUserTie className="icon" />
                      <h3>Expertise</h3>
                      <p>
                        Our team of experienced professionals brings a wealth of
                        knowledge and expertise to every project, ensuring the
                        best possible outcome.
                      </p>
                    </div>
                    <div className="card">
                      <FaLightbulb className="icon" />
                      <h3>Innovation</h3>
                      <p>
                        We are constantly exploring new ideas and technologies
                        to ensure that our clients stay ahead of the curve and
                        achieve their goals.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              {/* <div className="about__image">
                <img
                  src="https://www.rainbowchildlearning.com/wp-content/uploads/2019/03/event7.png"
                  alt="image of the section"
                />
              </div> */}
            </div>
          </TabPanel>
        </Tabs>
      </div>
    </section>
  );
};

export default About;
