import React from "react";
import NewArrivals from "../Components/NewArrivals";
import TopDeals from "../Components/TopDeals";

function Home() {
  return (
    <>
      <div className=" w-full px-4 md:px-16 py-6 ">
        <img
          src="https://res.cloudinary.com/dvj3mphwu/image/upload/v1766470420/image_3_hjgyl4.png"
          className="w-full"
          alt=""
        />
        <NewArrivals />
      </div>

      <img
        src="https://res.cloudinary.com/dvj3mphwu/image/upload/v1766472966/image_2_dhszzt.png"
        className="w-full"
      />

      <div className=" w-full px-4 md:px-16 py-6 ">

        <TopDeals/>
      </div>


    </>
  );
}

export default Home;
