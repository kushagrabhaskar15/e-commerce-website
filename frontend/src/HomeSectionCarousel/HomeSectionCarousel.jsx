import React from "react";
import AliceCarousel from "react-alice-carousel";
import "react-alice-carousel/lib/alice-carousel.css";
import HomeSectionCard from "../components/HomeSectionCard";
import KeyboardArrowLeftIcon from '@mui/icons-material/KeyboardArrowLeft';
import {Button} from 'reactstrap';

const HomeSectionCarousel = () => {
  const responsive = {
    0: { items: 1 },
    720: { items: 3 },
    1024: { items: 5.5 },
  };

  const items = [1, 1, 1, 1, 1, 1].map((item) => <HomeSectionCard />);

  return (
    <div className="relative display-flex">
      <div>
        <AliceCarousel
          mouseTracking
          items={items}
          responsive={responsive}
          disableButtonsControls
          disableDotsControls
        />
        <Button className='z-50' sx={{position:"absolute",top:"8rem",color:"white",right:"0rem",transform:"translateX(50%) rotate(90deg)"}}>
            <KeyboardArrowLeftIcon sx={{transform:"rotate(180deg)"}}/>
        </Button>
      </div>
    </div>
  );
};

export default HomeSectionCarousel;
