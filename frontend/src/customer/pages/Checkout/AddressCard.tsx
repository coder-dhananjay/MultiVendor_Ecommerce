import { IconButton, Radio } from '@mui/material'
import React from 'react'
import type { Address } from '../../../types/userTypes';
import DeleteIcon from '@mui/icons-material/Delete';
import { red } from "@mui/material/colors";

interface AddressCardProps {
    value: number;
    selectedValue: number;
    handleChange: (e: any) => void;
    item: Address;
    onDelete?: (addressId: string) => void;
}
const AddressCard: React.FC<AddressCardProps> = ({ value, selectedValue, handleChange, item, onDelete }) => {


    return (
        <div className='p-5 border rounded-md flex items-start justify-between gap-3'>
            <div className="flex">
                <div>
                    <Radio
                        checked={value == selectedValue}
                        onChange={handleChange}
                        value={value}
                        name="radio-buttons"
                        inputProps={{ 'aria-label': 'B' }}
                    />
                </div>

                <div className='space-y-3 pt-3'>
                    <h1>{item.name}</h1>
                    <p className='w-[320px]'>
                        {item.address},
                        {item.locality},
                        {item.city},
                        {item.state} - {item.pinCode}</p>
                    <p><strong>Mobile : </strong> {item.mobile}</p>
                </div>
            </div>
            {item._id && onDelete && (
                <IconButton
                    aria-label="delete address"
                    onClick={() => onDelete(item._id!.toString())}
                >
                    <DeleteIcon sx={{ color: red[700] }} />
                </IconButton>
            )}
        </div>
    )
}

export default AddressCard
