import React from 'react'
import { useShop } from '../context/ShopContext'

export default function ResetFilters() {
   const { resetFilters } = useShop();
   
  return (
    <button onClick={resetFilters}
    className='px-4 py-2 rounded-[22px] border-1 border-[#6603fc] text-white bg-[#8238f0] hover:text-white cursor-pointer transition'
    >Reset Filters</button>
  )
}



