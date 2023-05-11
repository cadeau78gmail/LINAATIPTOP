import { FaQuoteLeft, FaQuoteRight } from "react-icons/fa";

const Testimonials = () => {
  const testimonials = [
    {
      id: 1,
      name: "John Smith",
      photo:
        "https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_1280.png",
      testimonial:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce fringilla quam ac lorem aliquam tempus. Aenean rutrum tellus vel arcu consequat bibendum.",
    },
    {
      id: 2,
      name: "Mary Johnson",
      photo:
        "https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_1280.png",
      testimonial:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce fringilla quam ac lorem aliquam tempus. Aenean rutrum tellus vel arcu consequat bibendum.",
    },
    {
      id: 3,
      name: "David Lee",
      photo:
        "https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_1280.png",
      testimonial:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce fringilla quam ac lorem aliquam tempus. Aenean rutrum tellus vel arcu consequat bibendum.",
    },
  ];

  return (
    <section className="testimonials">
      <h2>What Our Customers Say</h2>
      <div className="testimonial-cards">
        {testimonials.map((testimonial) => (
          <div key={testimonial.id} className="testimonial-card">
            <div className="testimonial-content">
              <FaQuoteLeft className="quote-icon left" />
              <p>{testimonial.testimonial}</p>
              <FaQuoteRight className="quote-icon right" />
            </div>
            <div className="testimonial-author">
              <img src={testimonial.photo} alt={testimonial.name} />
              <h3>{testimonial.name}</h3>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Testimonials;
