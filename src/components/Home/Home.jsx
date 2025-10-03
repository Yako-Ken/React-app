import React from 'react'
import "./Home.module.css"
import FeatureProducts from '../FeatureProducts/FeatureProducts'
import MianSlider from '../MainSlider/MainSlider'
import CatSlider from '../CatSlider/CatSlider'

export default function Home() {
  return (
    <>
    <MianSlider/>
    <CatSlider/>
    <FeatureProducts/>
    </>
  )
}
