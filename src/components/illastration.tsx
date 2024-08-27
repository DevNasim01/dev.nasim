"use client";

import React from 'react';

export default function Illastration(){
  const handleError = (event: any) => {
    event.target.onerror = null; // Prevent looping
    event.target.src = "/web.gif";
  };

  return (
    <img
    className='drop-shadow-2xl px-14 md:px-10 lg:px-0'
      src="/web.svg"
      alt="loading..."
      width={500}
      height={300}
      onError={handleError}
    />
  );
}
