import {
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from "@mui/material";
import React from "react";
import { useAppDispatch, useAppSelector } from "../../../Redux Toolkit/Store";
import { type Order, type OrderItem } from "../../../types/orderTypes";
import { fetchPayoutsBySeller } from "../../../Redux Toolkit/Seller/payoutSlice";

const PayoutsTable = () => {
  const { sellerOrder } = useAppSelector((store) => store);
  const dispatch = useAppDispatch();
  const hasOrders = (sellerOrder.orders?.length ?? 0) > 0;

  React.useEffect(() => {
    dispatch(fetchPayoutsBySeller(localStorage.getItem("seller_jwt") || ""));
  }, [dispatch]);

  return (
    <div>
      <TableContainer component={Paper}>
        <Table sx={{ minWidth: 700 }} aria-label="customized table">
          <TableHead>
            <TableRow>
              <TableCell>Date</TableCell>
              <TableCell>Amount</TableCell>
              <TableCell align="right">Status</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {!hasOrders && (
              <TableRow>
                <TableCell colSpan={3} align="center">
                  <span className="font-bold text-xl">No transaction made</span>
                </TableCell>
              </TableRow>
            )}
            {(sellerOrder.orders || []).map((item: Order) => (
              <TableRow key={item._id}>
                <TableCell align="left">{item._id}</TableCell>
                <TableCell component="th" scope="row">
                  <div className="flex gap-1 flex-wrap">
                    {item.orderItems.map((orderItem: OrderItem) => (
                      <div key={orderItem._id} className="flex gap-5">
                        <img
                          className="w-20 rounded-md"
                          src={orderItem.product.images[0]}
                          alt=""
                        />
                        <div className="flex flex-col justify-between py-2">
                          <h1>Title: {orderItem.product.title}</h1>
                          <h1>Price: Rs.{orderItem.product.sellingPrice}</h1>
                          <h1>Color: {orderItem.product.color}</h1>
                          <h1>Size: {orderItem.size}</h1>
                        </div>
                      </div>
                    ))}
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </div>
  );
};

export default PayoutsTable;
