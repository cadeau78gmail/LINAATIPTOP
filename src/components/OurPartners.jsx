const partnerData = [
  {
    name: "Mountain Top Publishers",
    logo: "https://res.cloudinary.com/nrob/image/upload/v1685447435/tip%20top%20consultancy/wwowsmzzgcfiqd9axlex.png",
    website: "https://mountaintoppublishers.com",
  },
  {
    name: "Plan International",
    logo: "https://res.cloudinary.com/nrob/image/upload/v1685447467/tip%20top%20consultancy/apn1tc3mswtf2mzzjki2.png",
    website: "https://www.plan-international.org",
  },
  {
    name: "Good Neighbors",
    logo: "https://www.tender.rw/IMG/moton68.jpg?1572972661",
    website: "https://www.goodneighbors.org",
  },
  {
    name: "World Vision International",
    logo: "https://res.cloudinary.com/nrob/image/upload/v1685447937/tip%20top%20consultancy/afvn6hgbsih7fo2vwwfh.jpg",
    website: "https://www.wvi.org",
  },
  {
    name: "Food for the Hungry",
    logo: "https://res.cloudinary.com/nrob/image/upload/v1685447946/tip%20top%20consultancy/kohldg6twzskbrud5dpg.jpg",
    website: "https://www.fh.org",
  },
  {
    name: "Foundazione Marchegaglia Onlus",
    logo: "https://res.cloudinary.com/nrob/image/upload/v1685447883/tip%20top%20consultancy/nrbcmigxvnf68mzjrj6n.png",
    website: "https://www.marchegagliaonlus.it",
  },
  {
    name: "NPO Think About Education",
    logo: "https://pbs.twimg.com/media/FwOdmP6WAAAoKon?format=jpg&name=medium",
    website: "https://www.thinkabouteducation.org",
  },
  {
    name: "Psychological-African Foundation",
    logo: "https://www.africanimpactfoundation.org/wp-content/uploads/2017/11/Landscape-logo-FOR-WEBSITE.png",
    website: "https://www.psychological-african-foundation.org",
  },
];

const OurPartners = () => {
  return (
    <div className="our-partners">
      <h2>Our Partners</h2>
      <div className="partner-list">
        {partnerData.map((partner) => (
          <a
            key={partner.name}
            href={partner.website}
            target="_blank"
            rel="noopener noreferrer"
            className="partner-logo"
          >
            <img src={partner.logo} alt={partner.name} />
            <div className="partner-overlay">
              <span>Visit Website</span>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
};

export default OurPartners;
