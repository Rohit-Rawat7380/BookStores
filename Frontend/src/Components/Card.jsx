import React, { useEffect, useState } from "react";
import axios from 'axios'
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import Temp from "./Temp.jsx";

const Card = () => {
  
const [book,setBook]=useState([])
  useEffect(()=>{
     const getBook = async()=>{
      try{
     const res = await axios.get("http://localhost:4001/book") ;
     console.log(res.data)
     setBook(res.data)
    } catch (error){
      console.log(error) ;
    }
     };
     getBook() ;
  },[])

  const freeCard = book.filter((data) => data.category === "free" );
  var settings = {
    dots: true,
    infinite: false,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 3,
    initialSlide: 0,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 3,
          infinite: true,
          dots: true
        }
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 2,
          initialSlide: 2
        }
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1
        }
      }
    ]
    };
 
  return (
    <>
    <div className="flex flex-col dark:bg-slate-600 dark:text-white">
      <div className="flex flex-col p-8">
        <h1 className="font-semibold text-xl">Free Offered Courses</h1>
        <p className="mt-1 mb-2">Lorem ipsum dolor sit amet, consectetur adipisicing elit. Sint quia tempora excepturi eum dolore. Quam voluptatibus mollitia aliquam odit quibusdam? Accusamus expedita esse explicabo, ullam a aperiam iure excepturi veniam?</p>
       </div>
      <div className="slider-container md:ml-20">
      <Slider {...settings}>
        {freeCard.map((ca) => (
            <Temp ca={ca} key={ca.id}/>
        ))}
      </Slider>
      </div>
    </div>
    </>
  );
};

export default Card;
