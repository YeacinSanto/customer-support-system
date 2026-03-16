import React from 'react';
import './hero.css'

const Hero = ({ inProgress, resolved }) => {
  return (
    <div className="grid lg:grid-cols-2 gap-4">

      <div className="in-progress card bg-base-100 image-full w-11/12 shadow-sm">

        <div className="flex justify-between items-center p-6">

          <figure>
            <img src="/vector1.png" className="w-1/2"/>
          </figure>

          <div className="text-center">
            <h3 className="text-white text-2xl font-bold">In-Progress</h3>
            <p className="text-white text-4xl font-bold">{inProgress}</p>
          </div>

          <figure className="rotate">
            <img src="/vector1.png" className="w-1/2"/>
          </figure>

        </div>

      </div>

      <div className="resolve card bg-base-100 image-full w-11/12 shadow-sm">

        <div className="flex justify-between items-center p-6">

          <figure>
            <img src="/vector1.png" className="w-1/2"/>
          </figure>

          <div className="text-center">
            <h3 className="text-white text-2xl font-bold">Resolved</h3>
            <p className="text-white text-4xl font-bold">{resolved}</p>
          </div>

          <figure className="rotate">
            <img src="/vector1.png" className="w-1/2"/>
          </figure>

        </div>

      </div>

    </div>
  );
};

export default Hero;