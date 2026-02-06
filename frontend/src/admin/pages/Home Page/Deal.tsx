import { Button } from '@mui/material'
import React, { useEffect, useState } from 'react'
import DealsTable from './DealsTable'
import { useAppDispatch, useAppSelector } from '../../../Redux Toolkit/Store'
import DealsCategoryTable from './DealsCategoryTable'
import CreateDealForm from './CreateDealForm'
import { fetchHomeCategories } from '../../../Redux Toolkit/Customer/Customer/AsyncThunk'
const tab = [
    { name: "Deals" },
    { name: "Categories" },
    { name: "Create Deal" }
]
const Deal = () => {
    const [activeTab, setActiveTab] = useState(tab[0].name);
    const { sellers } = useAppSelector((store) => store);
    const dispatch = useAppDispatch();

    const handleActiveTab = (item: any) => {
        setActiveTab(item.name);
    }
    useEffect(() => {
        dispatch(fetchHomeCategories());
    }, [dispatch])
    return (
        <div>
            <div className=''>

                <div className='flex gap-4'>
                    {tab.map((item) => <Button onClick={() => handleActiveTab(item)} variant={activeTab === item.name ? "contained" : "outlined"}>{item.name}</Button>)}

                </div>
                <div className='mt-5'>
                    {activeTab === "Deals" ? <DealsTable /> : activeTab==="Categories"? <DealsCategoryTable />:<div className='mt-5 border-t flex flex-col justify-center items-center h-[70vh]'>
                        
                        <CreateDealForm/></div>}
                </div>

            </div>
        </div>
    )
}

export default Deal
