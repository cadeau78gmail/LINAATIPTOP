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
      <Product />
    </div>
  );
};

export default Home;
