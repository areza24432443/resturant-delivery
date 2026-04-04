"use client"
import React from 'react'
import Countdown from 'react-countdown'


const endingDate = new Date("2023-03-28")


function CountDown() {


  return (

    <Countdown className='text-yellow-500 text-5xl' date={endingDate}/>
  )
}

export default CountDown