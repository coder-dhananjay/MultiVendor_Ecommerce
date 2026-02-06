import { FormControl, FormHelperText, InputLabel, MenuItem, Select } from "@mui/material";
import type { SelectChangeEvent } from "@mui/material/Select";
import { useAppSelector } from "../../../Redux Toolkit/Store";
import { type HomeCategory } from "../../../types/homeDataTypes";

type DealsCategorySelectorProps = {
  value: string;
  onChange: (event: SelectChangeEvent<string>) => void;
  error?: boolean;
  helperText?: string;
  label?: string;
};

const DealsCategorySelector = ({
  value,
  onChange,
  error,
  helperText,
  label = "Category",
}: DealsCategorySelectorProps) => {
  const { homePage } = useAppSelector((store) => store);
  const categories = (homePage.homeCategories ?? []).filter(
    (item: HomeCategory) => item.section === "DEALS"
  );

  return (
    <FormControl fullWidth error={Boolean(error)} required>
      <InputLabel id="deals-category-label">{label}</InputLabel>
      <Select
        labelId="deals-category-label"
        id="category"
        name="category"
        value={value}
        onChange={onChange}
        label={label}
      >
        {categories.map((item) => (
          <MenuItem key={item._id} value={item._id}>
            {item.categoryId}
          </MenuItem>
        ))}
      </Select>
      {helperText ? <FormHelperText>{helperText}</FormHelperText> : null}
    </FormControl>
  );
};

export default DealsCategorySelector;
