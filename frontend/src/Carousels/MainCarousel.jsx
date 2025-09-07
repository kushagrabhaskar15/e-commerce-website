import { RectangleGroupIcon } from '@heroicons/react/16/solid';
import React from 'react';
import AliceCarousel from 'react-alice-carousel';
import 'react-alice-carousel/lib/alice-carousel.css';
import {MainCarouselData} from './MainCarouselData';

function MainCarousel(){
    const items = MainCarouselData.map((item)=>{<img src={item.images} alt="cannot display img"/>})

    return(
        <AliceCarousel
            mouseTracking
            items={items}
            disableButtonsControls
            autoPlay
            autoPlayInterval={2000}
            infinite
        />
    );
}

export default MainCarousel;