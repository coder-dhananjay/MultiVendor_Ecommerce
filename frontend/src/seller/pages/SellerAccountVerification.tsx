import { useEffect } from 'react'
import { useLocation, useNavigate, useParams } from 'react-router-dom'
import { useAppDispatch } from '../../Redux Toolkit/Store';
import { verifySellerEmail } from '../../Redux Toolkit/Seller/sellerSlice';

const SellerAccountVerification = () => {
  const{ otp}=useParams();
  const location = useLocation();
  const navigate=useNavigate()
  const dispatch=useAppDispatch();

  useEffect(()=>{
    const email = new URLSearchParams(location.search).get("email");
    if (!otp || !email) return;
    dispatch(verifySellerEmail({otp:Number(otp), email, navigate}))
  },[otp, location.search])


  return (
    <div>SellerAccountVerification</div>
  )
}

export default SellerAccountVerification
