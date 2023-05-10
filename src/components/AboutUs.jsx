import React, { useState } from "react";
import { Tab, Tabs, TabList, TabPanel } from "react-tabs";
// import "./About.scss";

const About = () => {
  const tabs = [
    {
      title: "Our History",
      content:
        "Tip Top Consultancy Group was founded in 1995 with the goal of helping businesses achieve success through expert consulting services. Since then, we have worked with companies of all sizes and across a variety of industries to improve their operations, increase their profitability, and drive growth.",
    },
    {
      title: "Our Team",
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
        <h2 className="about__heading">About Us</h2>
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

          {tabs.map((tab, index) => (
            <TabPanel key={index} className="about__tab-panel">
              <div className="about__content">
                <div className="about__text">
                  <p>{tab.content}</p>
                </div>
                <div className="about__image">
                  <img
                    src="https://res.cloudinary.com/nrob/image/upload/v1683698682/tip%20top%20consultancy/dtrcyd2vksrlwgb4zzaf.jpg"
                    alt="About us"
                  />
                </div>
              </div>
            </TabPanel>
          ))}
        </Tabs>
      </div>
    </section>
  );
};

export default About;
