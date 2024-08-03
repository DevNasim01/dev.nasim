"use client";

import React from 'react';

export default function Illastration(){
  const handleError = (event: any) => {
    event.target.onerror = null; // Prevent looping
    event.target.src = "/web.gif";
  };

  return (
    <img
    className='drop-shadow-2xl'
      src="/web.svg"
      alt="loading..."
      onError={handleError}
    />
  );
}
