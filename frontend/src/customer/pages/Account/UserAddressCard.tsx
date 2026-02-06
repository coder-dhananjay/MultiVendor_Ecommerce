import { IconButton } from '@mui/material'
import DeleteIcon from '@mui/icons-material/Delete';
import { red } from "@mui/material/colors";
import type { Address } from '../../../types/userTypes'

const UserAddressCard = ({ item, onDelete }: { item: Address; onDelete?: (addressId: string) => void }) => {
  return (
    <div className='p-5 border rounded-md flex items-start justify-between gap-3'>
      <div className='space-y-3'>
        <h1 className='font-semibold'>{item.name}</h1>
        <p className='w-[320px]'>
          {item.address},
          {item.locality},
          {item.city},
          {item.state} - {item.pinCode}</p>
        <p><strong>Mobile : </strong> {item.mobile}</p>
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

export default UserAddressCard
