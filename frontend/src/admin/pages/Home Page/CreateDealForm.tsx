import { Box, Button, TextField, Typography } from '@mui/material'
import { useFormik } from 'formik';
import React from 'react'
import { useAppDispatch } from '../../../Redux Toolkit/Store';
import { createDeal } from '../../../Redux Toolkit/Admin/DealSlice';
import DealsCategorySelector from './DealsCategorySelector';

const CreateDealForm = () => {
  const dispatch = useAppDispatch()
  const formik = useFormik({
    initialValues: {
      discount: 0,
      category: "",
    },
    // validationSchema: validationSchema,
    onSubmit: (values) => {

      // console.log("Form Data -- :", values);
      dispatch(createDeal({
        discount: values.discount, 
        category: {
          _id: values.category
        }
      }))

    },
  });
  return (
    <Box
      component="form"
      onSubmit={formik.handleSubmit}
      sx={{ maxWidth: 500, margin: "auto", padding: 3 }}
      className="space-y-6"
    >
      <Typography className='text-center' variant="h4" gutterBottom>
        Create Deal
      </Typography>

      {/* Image Field */}
      <TextField
        fullWidth
        id="discount"
        name="discount"
        label="Discount"
        type="number"
        value={formik.values.discount}
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
        error={formik.touched.discount && Boolean(formik.errors.discount)}
        helperText={formik.touched.discount && formik.errors.discount}
      />

      <DealsCategorySelector
        value={formik.values.category}
        onChange={formik.handleChange}
        error={formik.touched.category && Boolean(formik.errors.category)}
        helperText={formik.touched.category ? formik.errors.category : undefined}
      />



      {/* Submit Button */}
      <Button
        color="primary"
        variant="contained"
        fullWidth
        type="submit"
        sx={{ py: ".9rem" }}
      >
        Submit
      </Button>
    </Box>
  )
}

export default CreateDealForm
