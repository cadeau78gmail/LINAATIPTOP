// import React from "react";
import ImageGallery from "react-image-gallery";
import "react-image-gallery/styles/css/image-gallery.css";

const images = [
  {
    original:
      "https://res.cloudinary.com/nrob/image/upload/v1683698683/tip%20top%20consultancy/jstedsvd0qnfgjcjalpu.jpg",
    thumbnail:
      "https://res.cloudinary.com/nrob/image/upload/v1683698683/tip%20top%20consultancy/jstedsvd0qnfgjcjalpu.jpg",
    description: "Image gallery",
  },
  {
    original:
      "https://res.cloudinary.com/nrob/image/upload/v1683698682/tip%20top%20consultancy/dtrcyd2vksrlwgb4zzaf.jpg",
    thumbnail:
      "https://res.cloudinary.com/nrob/image/upload/v1683698682/tip%20top%20consultancy/dtrcyd2vksrlwgb4zzaf.jpg",
    description: "Image in tip top gallery",
  },
  {
    original:
      "https://res.cloudinary.com/nrob/image/upload/v1683698682/tip%20top%20consultancy/fr70ie1tparva35opik8.jpg",
    thumbnail:
      "https://res.cloudinary.com/nrob/image/upload/v1683698682/tip%20top%20consultancy/fr70ie1tparva35opik8.jpg",
    description: "Image in tip top gallery",
  },
  {
    original:
      "https://res.cloudinary.com/nrob/image/upload/v1685181319/tip%20top%20consultancy/books/ftvb6mp5kpweg12ryky6.png",
    thumbnail:
      "https://res.cloudinary.com/nrob/image/upload/v1685181319/tip%20top%20consultancy/books/ftvb6mp5kpweg12ryky6.png",
    description: "Book",
  },
  {
    original:
      "https://res.cloudinary.com/nrob/image/upload/v1685186678/tip%20top%20consultancy/toys/yjwmhyiowotbtgxbfoqk.jpg",
    thumbnail:
      "https://res.cloudinary.com/nrob/image/upload/v1685186678/tip%20top%20consultancy/toys/yjwmhyiowotbtgxbfoqk.jpg",
    description: "Toy image 2",
  },
  {
    original:
      "https://res.cloudinary.com/nrob/image/upload/v1685442504/tip%20top%20consultancy/charts/tlw0p0elwohsjcu8nstp.jpg",
    thumbnail:
      "https://res.cloudinary.com/nrob/image/upload/v1685442504/tip%20top%20consultancy/charts/tlw0p0elwohsjcu8nstp.jpg",
    description: "Image 1 description",
  },
  {
    original:
      "https://res.cloudinary.com/nrob/image/upload/v1685442504/tip%20top%20consultancy/charts/iru7ewnnvvnciymkwz6z.jpg",
    thumbnail:
      "https://res.cloudinary.com/nrob/image/upload/v1685442504/tip%20top%20consultancy/charts/iru7ewnnvvnciymkwz6z.jpg",
    description: "Image 2 description",
  },
  {
    original:
      "https://res.cloudinary.com/nrob/image/upload/v1685442504/tip%20top%20consultancy/charts/pp3efjq7jmvoyrxfupqv.jpg",
    thumbnail:
      "https://res.cloudinary.com/nrob/image/upload/v1685442504/tip%20top%20consultancy/charts/pp3efjq7jmvoyrxfupqv.jpg",
    description: "Image 3 description",
  },
  {
    original:
      "https://res.cloudinary.com/nrob/image/upload/v1685442504/tip%20top%20consultancy/charts/okpsomvbtfusxukiizua.jpg",
    thumbnail:
      "https://res.cloudinary.com/nrob/image/upload/v1685442504/tip%20top%20consultancy/charts/okpsomvbtfusxukiizua.jpg",
    description: "Image 4 description",
  },
  {
    original:
      "https://res.cloudinary.com/nrob/image/upload/v1685442503/tip%20top%20consultancy/charts/u3pxexlhciuws4bl4w8l.jpg",
    thumbnail:
      "https://res.cloudinary.com/nrob/image/upload/v1685442503/tip%20top%20consultancy/charts/u3pxexlhciuws4bl4w8l.jpg",
    description: "Image 5 description",
  },
  {
    original:
      "https://res.cloudinary.com/nrob/image/upload/v1685442503/tip%20top%20consultancy/charts/tj3cdqve1zeechfe2h3e.jpg",
    thumbnail:
      "https://res.cloudinary.com/nrob/image/upload/v1685442503/tip%20top%20consultancy/charts/tj3cdqve1zeechfe2h3e.jpg",
    description: "Image 6 description",
  },
  {
    original:
      "https://res.cloudinary.com/nrob/image/upload/v1685442503/tip%20top%20consultancy/charts/oabvgzz0sytz9qr8phr0.jpg",
    thumbnail:
      "https://res.cloudinary.com/nrob/image/upload/v1685442503/tip%20top%20consultancy/charts/oabvgzz0sytz9qr8phr0.jpg",
    description: "Image 7 description",
  },
  {
    original:
      "https://res.cloudinary.com/nrob/image/upload/v1685181320/tip%20top%20consultancy/books/rvys1wx2kkfhpd4tkihe.png",
    thumbnail:
      "https://res.cloudinary.com/nrob/image/upload/v1685181320/tip%20top%20consultancy/books/rvys1wx2kkfhpd4tkihe.png",
    description: "Book",
  },
  {
    original:
      "https://res.cloudinary.com/nrob/image/upload/v1685186677/tip%20top%20consultancy/toys/ioinnojfnlz4suqa8eta.webp",
    thumbnail:
      "https://res.cloudinary.com/nrob/image/upload/v1685186677/tip%20top%20consultancy/toys/ioinnojfnlz4suqa8eta.webp",
    description: "Toy image 3",
  },

  {
    original:
      "https://res.cloudinary.com/nrob/image/upload/v1685186676/tip%20top%20consultancy/toys/fkuibm4qyvxoy4t1r5q0.jpg",
    thumbnail:
      "https://res.cloudinary.com/nrob/image/upload/v1685186676/tip%20top%20consultancy/toys/fkuibm4qyvxoy4t1r5q0.jpg",
    description: "Toy Image 1",
  },
  {
    original:
      "https://res.cloudinary.com/nrob/image/upload/v1685186678/tip%20top%20consultancy/toys/eg2drpm3p6jjsfbcxzyr.jpg",
    thumbnail:
      "https://res.cloudinary.com/nrob/image/upload/v1685186678/tip%20top%20consultancy/toys/eg2drpm3p6jjsfbcxzyr.jpg",
    description: "Toy Image 2",
  },
  {
    original:
      "https://res.cloudinary.com/nrob/image/upload/v1685186677/tip%20top%20consultancy/toys/dmqdcawu4laes85j1pdw.jpg",
    thumbnail:
      "https://res.cloudinary.com/nrob/image/upload/v1685186677/tip%20top%20consultancy/toys/dmqdcawu4laes85j1pdw.jpg",
    description: "Toy Image 3",
  },
  {
    original:
      "https://res.cloudinary.com/nrob/image/upload/v1685186678/tip%20top%20consultancy/toys/hxrwpancpos6fklmwwcz.jpg",
    thumbnail:
      "https://res.cloudinary.com/nrob/image/upload/v1685186678/tip%20top%20consultancy/toys/hxrwpancpos6fklmwwcz.jpg",
    description: "Toy Image 4",
  },
  {
    original:
      "https://res.cloudinary.com/nrob/image/upload/v1685186678/tip%20top%20consultancy/toys/iywlq0alz4eg8oog7bkh.jpg",
    thumbnail:
      "https://res.cloudinary.com/nrob/image/upload/v1685186678/tip%20top%20consultancy/toys/iywlq0alz4eg8oog7bkh.jpg",
    description: "Toy Image 5",
  },
  {
    original:
      "https://res.cloudinary.com/nrob/image/upload/v1685186676/tip%20top%20consultancy/toys/eayu9dyz5bhxuddlw5vg.jpg",
    thumbnail:
      "https://res.cloudinary.com/nrob/image/upload/v1685186676/tip%20top%20consultancy/toys/eayu9dyz5bhxuddlw5vg.jpg",
    description: "Toy Image 6",
  },
  {
    original:
      "https://res.cloudinary.com/nrob/image/upload/v1685181318/tip%20top%20consultancy/books/c7e9fm8v5jlr22kbdmjp.png",
    thumbnail:
      "https://res.cloudinary.com/nrob/image/upload/v1685181318/tip%20top%20consultancy/books/c7e9fm8v5jlr22kbdmjp.png",
  },
  {
    original:
      "https://res.cloudinary.com/nrob/image/upload/v1685181318/tip%20top%20consultancy/books/p0ecvhmlxrtp0xsllavf.png",
    thumbnail:
      "https://res.cloudinary.com/nrob/image/upload/v1685181318/tip%20top%20consultancy/books/p0ecvhmlxrtp0xsllavf.png",
    description: "Book Image 1",
  },
  {
    original:
      "https://res.cloudinary.com/nrob/image/upload/v1685181318/tip%20top%20consultancy/books/rcb2ph1xemdfa4cb8fve.png",
    thumbnail:
      "https://res.cloudinary.com/nrob/image/upload/v1685181318/tip%20top%20consultancy/books/rcb2ph1xemdfa4cb8fve.png",
    description: "Book Image 2",
  },
  {
    original:
      "https://res.cloudinary.com/nrob/image/upload/v1685181319/tip%20top%20consultancy/books/cdmie2urpyzjh9b4lblq.png",
    thumbnail:
      "https://res.cloudinary.com/nrob/image/upload/v1685181319/tip%20top%20consultancy/books/cdmie2urpyzjh9b4lblq.png",
    description: "Book Image 3",
  },
  {
    original:
      "https://res.cloudinary.com/nrob/image/upload/v1685186679/tip%20top%20consultancy/toys/oq2hvmbma0qsqq9yi3mq.jpg",
    thumbnail:
      "https://res.cloudinary.com/nrob/image/upload/v1685186679/tip%20top%20consultancy/toys/oq2hvmbma0qsqq9yi3mq.jpg",
    description: "Book Image 4",
  },

  // Add more images here...
];

const TipTopImageGallery = () => {
  return (
    <div className="gallery">
      <ImageGallery items={images} lazyLoad={true} />
    </div>
  );
};

export default TipTopImageGallery;
