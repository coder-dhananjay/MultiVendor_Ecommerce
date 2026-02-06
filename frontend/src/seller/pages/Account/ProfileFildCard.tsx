import { Divider } from '@mui/material'

const ProfileFildCard = ({value,keys}:any) => {
  return (
    <div className='p-5 flex items-start gap-4 bg-slate-50 w-full'>
          <p className='w-20 lg:w-36 pr-2 shrink-0'>{keys}</p>
          <Divider orientation="vertical" flexItem />
          <p className='pl-3 lg:pl-6 font-semibold lg:text-lg flex-1 min-w-0 break-words'>{value}</p>
        </div>
  )
}

export default ProfileFildCard
