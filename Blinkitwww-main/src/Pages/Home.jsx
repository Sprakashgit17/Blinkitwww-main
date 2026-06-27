import React from 'react'
import Hero from '../Components/Hero'
import ProductCards from '../Components/ProductCard'
import TopProducts from '../Components/TopProducts'

export default function Home() {
  return (
    <div>
        <Hero/>
        <ProductCards/>
        <TopProducts/>
    </div>
  )
}
