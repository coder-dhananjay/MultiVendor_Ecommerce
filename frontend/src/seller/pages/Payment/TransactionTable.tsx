import * as React from 'react';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';
import { useAppDispatch, useAppSelector } from '../../../Redux Toolkit/Store';
import { fetchTransactionsBySeller } from '../../../Redux Toolkit/Seller/transactionSlice';
import {type Transaction } from '../../../types/Transaction';
import { redableDateTime } from '../../../util/redableDateTime';





export default function TransactionTable() {
 
  const { transaction } = useAppSelector(store => store);
  const dispatch = useAppDispatch();
  const hasTransactions = (transaction.transactions?.length ?? 0) > 0;



  React.useEffect(() => {
    dispatch(fetchTransactionsBySeller(localStorage.getItem("seller_jwt") || ""));
  }, [dispatch]);



  return (
    <>

      <TableContainer component={Paper}>
        <Table sx={{ minWidth: 700 }} aria-label="customized table">
          <TableHead>
            <TableRow>
              <TableCell>Date</TableCell>
              <TableCell>Customer Details</TableCell>
              <TableCell>Order</TableCell>
              <TableCell align="right">Amount</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {!hasTransactions && (
              <TableRow>
                <TableCell colSpan={4} align="center">
                  <span className="font-bold text-xl">No transaction made</span>
                </TableCell>
              </TableRow>
            )}
            {(transaction.transactions || []).map((item: Transaction) => (
              <TableRow key={item._id}>
                <TableCell align="left"><div className='space-y-1'>
                  <h1 className='font-medium'>{redableDateTime(item.date).split("at")[0]}</h1>
                  <h1 className='text-xs text-gray-600 font-semibold'>{redableDateTime(item.date).split("at")[1]}</h1>
                  </div></TableCell>
                <TableCell component="th" scope="row">
                  <div className='space-y-2'>
                    <h1>{item.customer?.fullName || "N/A"}</h1>
                    <h1 className='font-semibold'>{item.customer?.email || "N/A"}</h1>
                    <h1 className='font-bold text-gray-600'>{item.customer?.mobile || "N/A"}</h1>
                  </div>
                </TableCell>
                <TableCell>
                  Order Id : <strong> {item.order?._id || "N/A"} </strong> 
                </TableCell>
                <TableCell
                  align="right">
                  ₹{item.order?.totalSellingPrice ?? 0}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </>
  );
}
