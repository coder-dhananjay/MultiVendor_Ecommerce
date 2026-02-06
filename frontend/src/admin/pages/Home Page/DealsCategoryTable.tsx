import {
  Box,
  Button,
  CircularProgress,
  IconButton,
  Modal,
  TextField,
  Typography,
} from "@mui/material";
import { useEffect, useState } from "react";
import { useAppDispatch, useAppSelector } from "../../../Redux Toolkit/Store";
import { uploadToCloudinary } from "../../../util/uploadToCloudnary";
import { createHomeCategory, deleteHomeCategory, fetchHomeCategories, updateHomeCategory } from "../../../Redux Toolkit/Customer/Customer/AsyncThunk";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import { type HomeCategory } from "../../../types/homeDataTypes";

function DealsCategoryTable() {
  const dispatch = useAppDispatch();
  const { homePage } = useAppSelector((store) => store);
  const categories = (homePage.homeCategories ?? []).filter(
    (item: HomeCategory) => item.section === "DEALS"
  );

  const [name, setName] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [image, setImage] = useState("");
  const [uploading, setUploading] = useState(false);
  const [selected, setSelected] = useState<HomeCategory | null>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    dispatch(fetchHomeCategories());
  }, [dispatch]);

  const handleCreate = () => {
    if (!name || !categoryId || !image) return;
    dispatch(
      createHomeCategory({
        name,
        categoryId,
        image,
        section: "DEALS",
      })
    );
    setName("");
    setCategoryId("");
    setImage("");
  };

  const handleEditOpen = (item: HomeCategory) => () => {
    setSelected(item);
    setOpen(true);
  };
  const handleEditClose = () => setOpen(false);

  const handleUpdate = () => {
    if (!selected?._id) return;
    dispatch(
      updateHomeCategory({
        id: selected._id,
        category: {
          name: selected.name,
          categoryId: selected.categoryId,
          image: selected.image,
          section: "DEALS",
        },
      })
    );
    setOpen(false);
  };

  const handleDelete = (id?: number | string) => () => {
    if (!id) return;
    dispatch(deleteHomeCategory(id));
  };

  const handleImageUpload = async (file: File | undefined, mode: "create" | "edit") => {
    if (!file) return;
    setUploading(true);
    const url = await uploadToCloudinary(file);
    if (mode === "create") setImage(url);
    if (mode === "edit" && selected) setSelected({ ...selected, image: url });
    setUploading(false);
  };

  return (
    <>
      <Typography variant="h6" className="mb-3">
        Deal Categories
      </Typography>

      <Box className="space-y-3 mb-6">
        <TextField
          fullWidth
          label="Category Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <TextField
          fullWidth
          label="Category Id"
          value={categoryId}
          onChange={(e) => setCategoryId(e.target.value)}
        />
        <div className="flex items-center gap-3">
          <input
            type="file"
            accept="image/*"
            onChange={(e) => handleImageUpload(e.target.files?.[0], "create")}
          />
          {uploading && <CircularProgress size={20} />}
          {image && (
            <img src={image} alt="preview" className="w-16 h-16 rounded object-cover" />
          )}
        </div>
        <Button variant="contained" onClick={handleCreate}>
          Create Category
        </Button>
      </Box>

      {categories.length === 0 ? (
        <Typography variant="body2">No categories found.</Typography>
      ) : (
        <div className="grid gap-4 grid-cols-1">
          {categories.map((item) => (
            <div key={item._id} className="border rounded-md p-3 flex gap-3 items-center">
              <img
                src={item.image}
                alt={item.categoryId}
                className="w-20 h-20 rounded object-contain bg-gray-50"
              />
              <div className="flex-1">
                <div className="font-medium">{item.name}</div>
                <div className="text-sm text-gray-500">{item.categoryId}</div>
              </div>
              <IconButton onClick={handleEditOpen(item)}>
                <EditIcon />
              </IconButton>
              <IconButton onClick={handleDelete(item._id)}>
                <DeleteIcon className="text-red-600" />
              </IconButton>
            </div>
          ))}
        </div>
      )}

      <Modal open={open} onClose={handleEditClose}>
        <Box className="bg-white p-5 rounded-md w-[90%] max-w-md mx-auto mt-24 space-y-3">
          <Typography variant="h6">Edit Category</Typography>
          <TextField
            fullWidth
            label="Category Name"
            value={selected?.name || ""}
            onChange={(e) =>
              setSelected((prev) => (prev ? { ...prev, name: e.target.value } : prev))
            }
          />
          <TextField
            fullWidth
            label="Category Id"
            value={selected?.categoryId || ""}
            onChange={(e) =>
              setSelected((prev) => (prev ? { ...prev, categoryId: e.target.value } : prev))
            }
          />
          <div className="flex items-center gap-3">
            <input
              type="file"
              accept="image/*"
              onChange={(e) => handleImageUpload(e.target.files?.[0], "edit")}
            />
            {uploading && <CircularProgress size={20} />}
            {selected?.image && (
              <img src={selected.image} alt="preview" className="w-16 h-16 rounded object-cover" />
            )}
          </div>
          <Button variant="contained" onClick={handleUpdate}>
            Update
          </Button>
        </Box>
      </Modal>
    </>
  );
}


export default DealsCategoryTable
