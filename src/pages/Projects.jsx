import HeroSection from "../components/HeroSection";

const Projects = () => {
  return (
    <div>
      <HeroSection
        title="Projects"
        subtitle="At Tip Top Consultancy Group, we are proud of the projects we have completed for our clients. From small businesses to large corporations, we have helped businesses of all sizes achieve their goals. Our team of experts works closely with clients to develop customized solutions that meet their unique needs. Contact us today to learn more about our past projects and how we can help your business succeed."
        backgroundImage="https://res.cloudinary.com/nrob/image/upload/v1683698682/tip%20top%20consultancy/fr70ie1tparva35opik8.jpg"
      />
      <section class="press-media-section">
        <h2>Press and Media Coverage</h2>
        <div class="video-gallery">
          <div class="video-wrapper">
            <iframe
              width="560"
              height="315"
              src="https://www.youtube.com/embed/VIDEO_ID_HERE"
              frameborder="0"
              allow="autoplay; encrypted-media"
              allowfullscreen
            ></iframe>
          </div>
          <div class="video-wrapper">
            <iframe
              width="560"
              height="315"
              src="https://www.youtube.com/embed/VIDEO_ID_HERE"
              frameborder="0"
              allow="autoplay; encrypted-media"
              allowfullscreen
            ></iframe>
          </div>
          <div class="video-wrapper">
            <iframe
              width="560"
              height="315"
              src="https://www.youtube.com/embed/VIDEO_ID_HERE"
              frameborder="0"
              allow="autoplay; encrypted-media"
              allowfullscreen
            ></iframe>
          </div>
          <div class="video-wrapper">
            <iframe
              width="560"
              height="315"
              src="https://www.youtube.com/embed/VIDEO_ID_HERE"
              frameborder="0"
              allow="autoplay; encrypted-media"
              allowfullscreen
            ></iframe>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Projects;
