import {
  Alert,
  Button,
  Checkbox,
  IconButton,
  Snackbar,
  TextField,
} from "@mui/material";
import { useEffect, useState } from "react";

import LocalOfferIcon from "@mui/icons-material/LocalOffer";
import { teal } from "@mui/material/colors";
import FavoriteIcon from "@mui/icons-material/Favorite";
import CartItemCard from "./CartItemCard";
import { useNavigate } from "react-router-dom";
import PricingCard from "./PricingCard";
import { useAppDispatch, useAppSelector } from "../../../Redux Toolkit/Store";
import {
  fetchUserCart,
  selectSelectedCartItemIds,
  setSelectedCartItemIds,
  toggleSelectedCartItemId,
} from "../../../Redux Toolkit/Customer/CartSlice";
import type { CartItem } from "../../../types/cartTypes";
import { applyCoupon } from "../../../Redux Toolkit/Customer/CouponSlice";
import { Close } from "@mui/icons-material";
import { sumCartItemSellingPrice } from "../../../util/cartCalculator";

const Cart = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { cart, auth, coupone } = useAppSelector((store) => store);
  const selectedCartItemIds = useAppSelector(selectSelectedCartItemIds);
  const [couponCode, setCouponCode] = useState("");
  const [snackbarOpen, setOpenSnackbar] = useState(false);
  const cartItems = cart.cart?.cartItems || [];
  const selectedItems = cartItems.filter((item) =>
    selectedCartItemIds.includes(String(item._id))
  );
  const allSelected =
    cartItems.length > 0 && selectedItems.length === cartItems.length;
  const couponDiscount =
    cart.cart?.couponCode && cart.cart?.couponPrice ? cart.cart.couponPrice : 0;

  useEffect(() => {
    dispatch(fetchUserCart(localStorage.getItem("jwt") || ""));
  }, [auth.jwt]);

  const handleChange = (e: any) => {
    setCouponCode(e.target.value);
  };

  const handleApllyCoupon = (apply: string) => {
    // console.log(couponCode,apply)

    var code = couponCode;

    if (apply == "false") {
      code = cart.cart?.couponCode || "";
    }

    dispatch(
      applyCoupon({
        apply,
        code,
        orderValue: sumCartItemSellingPrice(selectedItems) || 100,
        jwt: localStorage.getItem("jwt") || "",
      })
    );
  };
  const handleCloseSnackbar = () => {
    setOpenSnackbar(false);
  };

  useEffect(() => {
    if (coupone.couponApplied || coupone.error) {
      setOpenSnackbar(true);
      setCouponCode("");
    }
  }, [coupone.couponApplied, coupone.error]);

  console.log("cart ", coupone);
  return (
    <>
      {cart.cart && cart.cart?.cartItems.length !== 0 ? (
        <div className="pt-10 px-5 sm:px-10 md:px-60 lg:px-60 min-h-screen">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 ">
            <div className="lg:col-span-2 space-y-3 ">
              <div className="flex items-center gap-2 px-1">
                <Checkbox
                  checked={allSelected}
                  onChange={() =>
                    dispatch(
                      setSelectedCartItemIds(
                        allSelected
                          ? []
                          : cartItems.map((item) => String(item._id))
                      )
                    )
                  }
                />
                <span className="text-sm text-gray-600">Select All</span>
              </div>
              {cart.cart?.cartItems.map((item: CartItem) => (
                <CartItemCard
                  key={item._id}
                  item={item}
                  isSelected={selectedCartItemIds.includes(String(item._id))}
                  onToggleSelect={(id) => dispatch(toggleSelectedCartItemId(id))}
                />
              ))}
            </div>

            <div className="col-span-1  text-sm space-y-3">
              <div className="border rounded-md px-5 py-3 space-y-5">
                <div className="">
                  <div className="flex gap-3 text-sm items-center">
                    <LocalOfferIcon
                      sx={{ color: teal[600], fontSize: "17px" }}
                    />
                    <span>Apply Coupens</span>
                  </div>
                </div>
                {!cart.cart?.couponCode ? (
                  <div className="flex justify-between items-center">
                    <TextField
                      value={couponCode}
                      onChange={handleChange}
                      placeholder="coupon code"
                      className=""
                      size="small"
                    />
                    <Button
                      onClick={() => handleApllyCoupon("true")}
                      disabled={couponCode ? false : true}
                      size="small"
                    >
                      Aplly
                    </Button>
                  </div>
                ) : (
                  <div className="flex">
                    <div className="p-1 pl-5 pr-3 border rounded-full flex gap-2 items-center">
                      <span className="">{cart.cart.couponCode} Applied</span>
                      <IconButton
                        onClick={() => handleApllyCoupon("false")}
                        size="small"
                      >
                        <Close className="text-red-600" />
                      </IconButton>
                    </div>
                  </div>
                )}
              </div>

              <section className="border rounded-md">
                <PricingCard items={selectedItems} couponDiscount={couponDiscount} />
                <div className="p-5">
                  <Button
                    onClick={() => navigate("/checkout/address")}
                    sx={{ py: "11px" }}
                    variant="contained"
                    fullWidth
                    disabled={selectedItems.length === 0}
                  >
                    BUY NOW
                  </Button>
                </div>
              </section>

              <div
                className="border rounded-md px-5 py-4 flex justify-between items-center cursor-pointer"
                onClick={() => navigate("/wishlist")}
              >
                <span>Add From Whishlist</span>
                <FavoriteIcon sx={{ color: teal[600], fontSize: "21px" }} />
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="h-[85vh] flex justify-center items-center flex-col">
          <div className="text-center py-5">
            <h1 className="text-lg font-medium">hay its feels so light!</h1>
            <p className="text-gray-500 text-sm">
              there is nothing in your bag, lets add some items
            </p>
          </div>
          <Button
            variant="outlined"
            sx={{ py: "11px" }}
            onClick={() => navigate("/wishlist")}
          >
            Add Item From Wishlist
          </Button>
        </div>
      )}
      <Snackbar
        anchorOrigin={{ vertical: "top", horizontal: "right" }}
        open={snackbarOpen}
        autoHideDuration={6000}
        onClose={handleCloseSnackbar}
      >
        <Alert
          onClose={handleCloseSnackbar}
          severity={coupone.error ? "error" : "success"}
          variant="filled"
          sx={{ width: "100%" }}
        >
          {coupone.error ? coupone.error : "Coupon Applied successfully"}
        </Alert>
      </Snackbar>
    </>
  );
};

export default Cart;
