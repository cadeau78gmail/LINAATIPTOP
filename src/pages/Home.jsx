import AboutUs from "../components/About";
import Hero from "../components/Hero";
import InfoCard from "../components/common/InfoCard";

const Home = () => {
  const data = [
    {
      id: 1,
      title: "Books",
      description:
        "Tip Top books and readers mostly work successfully on courses for ECD and pre-school learning and cover the Early Childhood Development and Education Syllabus according to different African National Curriculums on Child Development aspects. Books contain more such as health activities, social activities, numeracy, and cognitive development and children are friendly gaining more skills on health and sanitations skills, socially interactive, and others. ",
      images: [
        {
          id: 1,
          src: "https://res.cloudinary.com/nrob/image/upload/v1685181320/tip%20top%20consultancy/books/rvys1wx2kkfhpd4tkihe.png",
          alt: "books",
        },
        {
          id: 2,
          src: "https://res.cloudinary.com/nrob/image/upload/v1685181319/tip%20top%20consultancy/books/ftvb6mp5kpweg12ryky6.png",
          alt: "books",
        },
        {
          id: 3,
          src: "https://res.cloudinary.com/nrob/image/upload/v1685181319/tip%20top%20consultancy/books/dbvgu6tjw8wcuavwlauq.png",
          alt: "books",
        },
        {
          id: 4,
          src: "https://res.cloudinary.com/nrob/image/upload/v1685181318/tip%20top%20consultancy/books/rcb2ph1xemdfa4cb8fve.png",
          alt: "books",
        },
        {
          id: 5,
          src: "https://res.cloudinary.com/nrob/image/upload/v1685181318/tip%20top%20consultancy/books/u1to9rslqr6dfrheoatk.png",
          alt: "books",
        },
        {
          id: 6,
          src: "https://res.cloudinary.com/nrob/image/upload/v1685181318/tip%20top%20consultancy/books/rcb2ph1xemdfa4cb8fve.png",
          alt: "books",
        },
      ],
    },
    {
      id: 2,
      title: "Toys",
      description:
        "Research shows that learning through play is an important part of a child’s development. Though ensuring your child has enough play time is a great benefit to families to allow their children to release some extra energy and a child begins to find out who they are through play, even during infancy. They do more than expanding their mind just by looking at their environment and taking in their surroundings. Children need learning toys to play with themselves and their parents. Learning through play, children develop emotional senses and they become responsibly responding to their surrounds. Learning toys lubricate have learning styles and children have fun in learning which is reducing school dropout.   ",
      images: [
        {
          id: 1,
          src: "https://res.cloudinary.com/nrob/image/upload/v1685186678/tip%20top%20consultancy/toys/dpfeabnogafhpm5i4owe.jpg",
          alt: "Toys",
        },
        {
          id: 2,
          src: "https://res.cloudinary.com/nrob/image/upload/v1685186678/tip%20top%20consultancy/toys/t4etodexjq5mtdodmm3o.jpg",
          alt: "Toys",
        },
        {
          id: 3,
          src: "https://res.cloudinary.com/nrob/image/upload/v1685186677/tip%20top%20consultancy/toys/e4f0pzl16awjnawbuwhh.jpg",
          alt: "Toys",
        },
        {
          id: 4,
          src: "https://res.cloudinary.com/nrob/image/upload/v1685186676/tip%20top%20consultancy/toys/eayu9dyz5bhxuddlw5vg.jpg",
          alt: "Toys",
        },
        {
          id: 5,
          src: "https://res.cloudinary.com/nrob/image/upload/v1685186676/tip%20top%20consultancy/toys/klt6dzpdlar62vd44tw8.jpg",
          alt: "Toys",
        },
        {
          id: 6,
          src: "https://res.cloudinary.com/nrob/image/upload/v1685186677/tip%20top%20consultancy/toys/ioinnojfnlz4suqa8eta.webp",
          alt: "Toys",
        },
      ],
    },
    {
      id: 4,
      title: "Charts and Flashcards",
      description:
        "Tip Top flash cards and wall charts and colored well designed for ECD and pre-school learning with the images helping children to memorize vocabularies.  Cards are also helping caregivers to create earning games to children for indoor paying. ",
      images: [
        {
          id: 1,
          src: "https://res.cloudinary.com/nrob/image/upload/v1685188717/tip%20top%20consultancy/charts/e4o2swksttbi58ad0nvq.jpg",
          alt: "Charts and Flashcards",
        },
        {
          id: 2,
          src: "https://res.cloudinary.com/nrob/image/upload/v1685188446/tip%20top%20consultancy/charts/ocqqjwboxowgxavqouyx.webp",
          alt: "Charts and Flashcards",
        },
        {
          id: 3,
          src: "https://res.cloudinary.com/nrob/image/upload/v1685188395/tip%20top%20consultancy/charts/vvbjdvipi65hlpazq1nk.webp",
          alt: "Charts and Flashcards",
        },
        {
          id: 4,
          src: "https://res.cloudinary.com/nrob/image/upload/v1685188543/tip%20top%20consultancy/charts/uao0kyp3oeuusi40wlfm.png",
          alt: "Charts and Flashcards",
        },
        {
          id: 5,
          src: "https://res.cloudinary.com/nrob/image/upload/v1685188446/tip%20top%20consultancy/charts/re3sajajhbiowkqu4tm1.webp",
          alt: "Charts and Flashcards",
        },
        {
          id: 6,
          src: "https://res.cloudinary.com/nrob/image/upload/v1685188543/tip%20top%20consultancy/charts/h0kajwdc1fwcm9esnjcs.png",
          alt: "Charts and Flashcards",
        },
      ],
    },
    {
      id: 3,
      title: "Consultancy services",
      description:
        "Tip Top provides different consultancy to enrich  “learn for change” project. Caregivers and parents get trainings and developed manuals on positive parenting, Child protection, social inclusive, gender sensitive and others.",
      images: [
        {
          id: 1,
          src: "https://res.cloudinary.com/nrob/image/upload/v1685187122/tip%20top%20consultancy/services/a1ob6vhsfiyrfxk6lrmh.jpg",
          alt: "Consultancy services",
        },
        {
          id: 2,
          src: "https://res.cloudinary.com/nrob/image/upload/v1685187122/tip%20top%20consultancy/services/a1ob6vhsfiyrfxk6lrmh.jpg",
          alt: "Consultancy services",
        },
        {
          id: 3,
          src: "https://res.cloudinary.com/nrob/image/upload/v1685187122/tip%20top%20consultancy/services/yozgee8n2wncnlojvsil.jpg",
          alt: "Consultancy services",
        },
        {
          id: 4,
          src: "https://res.cloudinary.com/nrob/image/upload/v1685187122/tip%20top%20consultancy/services/myvedcfcjmn5r4pd5wv4.jpg",
          alt: "Consultancy services",
        },
        {
          id: 5,
          src: "https://res.cloudinary.com/nrob/image/upload/v1685187122/tip%20top%20consultancy/services/qdw4hfb5ya2u1abafnwy.jpg",
          alt: "Consultancy services",
        },
        {
          id: 6,
          src: "https://res.cloudinary.com/nrob/image/upload/v1685187122/tip%20top%20consultancy/services/ungxoxjexw3eufgh44rr.jpg",
          alt: "Consultancy services",
        },
      ],
    },
  ];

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
      <AboutUs />
      <Product />
    </div>
  );
};

export default Home;
