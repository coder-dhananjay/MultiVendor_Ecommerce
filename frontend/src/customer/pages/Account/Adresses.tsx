import React from 'react'
import { useAppDispatch, useAppSelector } from '../../../Redux Toolkit/Store'
import UserAddressCard from './UserAddressCard'
import { deleteUserAddress } from '../../../Redux Toolkit/Customer/UserSlice'

const Addresses = () => {
    const { user } = useAppSelector(store => store)
    const dispatch = useAppDispatch()

    const handleDelete = (addressId: string) => {
        dispatch(deleteUserAddress({ addressId, jwt: localStorage.getItem("jwt") || "" }))
    }

    const uniqueAddresses = React.useMemo(() => {
        const addresses = user.user?.addresses || [];
        const map = new Map<string, any>();
        addresses.forEach((address: any) => {
            const key = address?._id ? address._id.toString() : JSON.stringify(address);
            if (!map.has(key)) {
                map.set(key, address);
            }
        });
        return Array.from(map.values());
    }, [user.user?.addresses]);
    return (
        <>
            <div className='space-y-3'>
                {uniqueAddresses.map((item) =>
                    <UserAddressCard
                        key={item._id}
                        item={item}
                        onDelete={handleDelete} />)}
            </div>
        </>
    )
}

export default Addresses
