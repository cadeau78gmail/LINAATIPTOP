// import {
//   FaChalkboardTeacher,
//   FaUserGraduate,
//   FaLaptop,
//   FaUserFriends,
//   FaBookOpen,
//   FaRunning,
// } from "react-icons/fa";

const OurProducts = () => {
  const products = [
    {
      image:
        "https://res.cloudinary.com/nrob/image/upload/v1685604508/tip%20top%20consultancy/charts/t7dvf5hue7x3hbnunr2u.jpg",
      title: "Books",
      description:
        "Our line of children's books is designed to help young children develop essential skills and knowledge. With fun and engaging stories, these books are perfect for both classroom and home use.",
    },
    {
      image:
        "https://res.cloudinary.com/nrob/image/upload/v1685605228/tip%20top%20consultancy/charts/qxqwkzuhohduujoqdgbj.jpg",
      title: "STEM Toys for Kids",
      description:
        "Our STEM toys are designed to encourage children to explore the world of science, technology, engineering, and math. From building sets to coding games, we offer a range of high-quality products that promote creativity and problem-solving skills.",
    },
    {
      image:
        "https://res.cloudinary.com/nrob/image/upload/v1685201865/tip%20top%20consultancy/lojrhqrdaing6vvakqeo.jpg",
      title: "Indoor Learning Materials",
      description:
        "Our indoor learning materials are designed to help young children learn and explore in a safe and fun environment. From building blocks to puzzles, we offer a range of high-quality products that promote early childhood development.",
    },
    {
      image:
        "https://res.cloudinary.com/nrob/image/upload/v1685605265/tip%20top%20consultancy/charts/vj9ts4qn56h4qy3kvxsf.jpg",
      title: "Outdoor Playing Materials",
      description:
        "Our outdoor playing materials are designed to encourage physical activity and exploration. From balls to jump ropes, we offer a range of high-quality products that promote gross motor skills and outdoor play.",
    },
  ];

  return (
    <section className="our-products">
      <div className="section-header">
        <h2>Our Products</h2>
        <p>
          Learn more about the products we offer to support early childhood
          education and development.
        </p>
      </div>
      <div className="products-grid">
        {products.map((product) => (
          <div className="product-card" key={product.title}>
            <div className="product-image">
              <img src={product.image} alt={product.title} />
            </div>
            <h3 className="product-title">{product.title}</h3>
            <p className="product-description">{product.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default OurProducts;
