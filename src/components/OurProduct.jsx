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
        "https://thereadingresidence.com/wp-content/uploads/2018/11/Best-Book-Series-For-Children-Aged-6-10-Years-Old.png",
      title: "Tip Top ECD Book Series",
      description:
        "Our line of children's books is designed to help young children develop essential skills and knowledge. With fun and engaging stories, these books are perfect for both classroom and home use.",
    },
    {
      image: "https://m.media-amazon.com/images/I/81jCzGUgG9L.jpg",
      title: "STEM Toys for Kids",
      description:
        "Our STEM toys are designed to encourage children to explore the world of science, technology, engineering, and math. From building sets to coding games, we offer a range of high-quality products that promote creativity and problem-solving skills.",
    },
    {
      image:
        "https://hips.hearstapps.com/goodhousekeeping-uk/main/embedded/40137/toybox.jpg?crop=1xw:0.5625xh;center,top&resize=1200:*",
      title: "Indoor Learning Materials",
      description:
        "Our indoor learning materials are designed to help young children learn and explore in a safe and fun environment. From building blocks to puzzles, we offer a range of high-quality products that promote early childhood development.",
    },
    {
      image:
        "https://media.istockphoto.com/id/1168751158/photo/kids-playground-equipment-in-public-park.jpg?s=612x612&w=0&k=20&c=yAnaGpmdoj76bnQ99td5aCqf6kusqo1O1i3Q-oPsUvA=",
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
