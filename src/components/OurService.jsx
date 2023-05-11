import {
  FaChalkboardTeacher,
  FaUserGraduate,
  FaLaptop,
  FaUserFriends,
  FaBookOpen,
  FaRunning,
} from "react-icons/fa";

const OurServices = () => {
  const services = [
    {
      icon: <FaChalkboardTeacher />,
      title: "Education Consultancy Services",
      description:
        "We provide expert guidance and support to educational institutions, including curriculum development, teacher training, and educational technology integration. Our team of experienced consultants can help schools and other organizations meet their educational goals and improve student outcomes.",
    },
    {
      icon: <FaUserGraduate />,
      title: "Professional Development and Training",
      description:
        "We offer a range of professional development and training programs for educators, administrators, and other professionals working in the field of education. Our courses and workshops cover a wide range of topics, including pedagogy, curriculum design, and educational technology.",
    },
    {
      icon: <FaLaptop />,
      title: "Educational Technology Integration",
      description:
        "Our team of experts can help educational institutions integrate technology into their teaching and learning practices. We can help schools and other organizations select and implement the right tools and platforms to enhance student learning and improve educational outcomes.",
    },
    {
      icon: <FaUserFriends />,
      title: "Parent Education and Involvement",
      description:
        "We believe that parents are a critical partner in their children's education. That's why we offer a range of services to help parents become more involved in their child's education and support their learning at home.",
    },
    {
      icon: <FaBookOpen />,
      title: "Children's Books and Learning Materials",
      description:
        "Our line of children's books and learning materials is designed to help young children develop essential skills and knowledge. From our popular book series to our indoor and outdoor learning materials, we offer a range of high-quality products to support early childhood development.",
    },
    {
      icon: <FaRunning />,
      title: "Special Education Services",
      description:
        "We provide a range of services to support students with special needs and their families. Our team of experts can help schools and other organizations develop and implement individualized education plans (IEPs) and provide the support and resources needed to ensure that all students can succeed.",
    },
  ];

  return (
    <section className="services">
      <div className="section-header">
        <h2>Our Services</h2>
        <p>
          Learn more about the services we offer to support early childhood
          education and development.
        </p>
      </div>
      <div className="services-grid">
        {services.map((service) => (
          <div className="service-card" key={service.title}>
            <div className="service-icon">{service.icon}</div>
            <h3 className="service-title">{service.title}</h3>
            <p className="service-description">{service.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default OurServices;
