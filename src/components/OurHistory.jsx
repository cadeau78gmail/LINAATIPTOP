import { FaHandshake, FaCubes, FaUsers } from "react-icons/fa";
import { motion } from "framer-motion";

const OurHistory = () => {
  const historyItems = [
    {
      icon: <FaHandshake />,
      title: "Partnership ",
      content:
        "So far, we thank and appreciated for a good partnership with stakeholders in the Industry for ideas and funds that raised us up and hold our shoulders to keep on going through these activities. The Development of Child Protection in Emergency Messages (CPIE Materials) and Manual for youth clubs and Parents as Information Education Communication Materials (IEC Materials) through access to quality education and ECD Project, which are helping parents and families positive parenting and get ideas to child protection rights and wellbeing. Through this projects, children and families accessed quality services to prevent and provide positive responses to violence, abuse, neglect, and exploitation appropriate to the best interest of the child and in line with minimum standards.",
    },
    {
      icon: <FaCubes />,
      title: "Learning material development and supply ",
      content:
        "Child Friendly Books, Storybooks, toys and other related learning materials occupied a big role Early Learning and teaching. ",
    },
    {
      icon: <FaUsers />,
      title: "Empowering Children and Families",
      content:
        "Through these projects,  children and families have accessed quality services to prevent and provide positive responses to violence, abuse, neglect, and exploitation appropriate to the best interest of the child and in line with minimum standards. Youth club members have been well equipped with knowledge about child risks and acquire knowledge regarding their rights and response, hence becoming agents of change at the community level. Girls and boys have been empowered to make safe decisions about their SRHR (Sexual and Reproductive Health and Rights) and build a strong foundation for development and learning. We are grateful to the stakeholders for acquiring skills and knowledge on Child Protection and Prevention of Child Risks through the learning materials and Information Education Communication Messages distributed.",
    },
  ];

  return (
    <div className="our-history-container">
      <h2>Our History</h2>
      <div className="cards">
        {historyItems.map((item, index) => (
          <motion.div
            key={index}
            className="history-item"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="history-icon">{item.icon}</div>
            <div className="history-content">
              <h3>{item.title}</h3>
              <p>{item.content}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default OurHistory;
