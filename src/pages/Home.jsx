import AboutUs from "../components/About";
import Hero from "../components/Hero";
import InfoCard from "../components/common/InfoCard";
import { data } from "../components/data/data";

const Home = () => {
  const Product = () => {
    return (
      <div>
        {data.map((item) => {
          const { id, title, description, images } = item;
          return (
            <InfoCard
              key={id}
              title={title}
              description={description}
              images={images}
            />
          );
        })}
      </div>
    );
  };
  return (
    <div>
      <Hero />
      {/* <AboutUs /> */}
      <div className="text-desc">
        <center>
          <p>
            At Tip Top, we offer educational products and services to help
            children to develop their emotional habits, creativity, and growth.
            Our exciting child-friendly workbooks, readers, toys, and other
            education consultancy services are designed to provide unparalleled
            learning outcomes and experiences to children including their
            families.
          </p>
        </center>
      </div>
      <Product />
    </div>
  );
};

export default Home;
