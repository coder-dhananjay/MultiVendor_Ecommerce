import { Divider } from "@mui/material";

import {
  sumCartItemMrpPrice,
  sumCartItemSellingPrice,
} from "../../../util/cartCalculator";
import type { CartItem } from "../../../types/cartTypes";

interface PricingCardProps {
  items: CartItem[];
  couponDiscount?: number;
}

const PricingCard: React.FC<PricingCardProps> = ({ items, couponDiscount = 0 }) => {
  const totalMrp = sumCartItemMrpPrice(items);
  const totalSelling = sumCartItemSellingPrice(items);
  const totalAfterCoupon = Math.max(totalSelling - couponDiscount, 0);
  return (
    <div>
      <div className="space-y-3 p-5">
        <div className="flex justify-between items-center">
          <span>Subtotal</span>
          <span>Rs. {totalMrp}</span>
        </div>
        <div className="flex justify-between items-center">
          <span>Discount</span>
          <span>Rs. {totalMrp - totalSelling}</span>
        </div>
        {couponDiscount > 0 ? (
          <div className="flex justify-between items-center">
            <span>Coupon Discount</span>
            <span>Rs. {couponDiscount}</span>
          </div>
        ) : null}
        <div className="flex justify-between items-center">
          <span>Shipping</span>
          <span>Rs. 79</span>
        </div>
        <div className="flex justify-between items-center">
          <span>plateform fee</span>
          <span className="text-teal-600">Free</span>
        </div>
      </div>
      <Divider />

      <div className="font-medium px-5 py-2 flex justify-between items-center">
        <span>Total</span>
        <span>Rs. {totalAfterCoupon}</span>
      </div>
    </div>
  );
};

export default PricingCard;