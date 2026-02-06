import {
  Button,
  Divider,
  TextField,
} from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import { useEffect, useState } from "react";

import ProfileFildCard from "../../../seller/pages/Account/ProfileFildCard";
import { useAppDispatch, useAppSelector } from "../../../Redux Toolkit/Store";
import { updateUserProfile } from "../../../Redux Toolkit/Customer/UserSlice";

const UserDetails = () => {
  const { user } = useAppSelector((store) => store);
  const dispatch = useAppDispatch();
  const [isEditing, setIsEditing] = useState(false);
  const [fullName, setFullName] = useState("");
  const [mobile, setMobile] = useState("");
  const [email, setEmail] = useState("");
  const [errors, setErrors] = useState({
    fullName: "",
    mobile: "",
    email: "",
  });

  useEffect(() => {
    setFullName(user.user?.fullName || "");
    setMobile(user.user?.mobile || "");
    setEmail(user.user?.email || "");
  }, [user.user?.fullName, user.user?.mobile, user.user?.email]);

  const validate = () => {
    const nextErrors = {
      fullName: "",
      mobile: "",
      email: "",
    };
    if (fullName.trim().length < 3) {
      nextErrors.fullName = "Name must be at least 3 letters";
    }
    if (!/^\d{10}$/.test(mobile.trim())) {
      nextErrors.mobile = "Mobile must be exactly 10 digits";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = "Invalid email format";
    }
    setErrors(nextErrors);
    return !nextErrors.fullName && !nextErrors.mobile && !nextErrors.email;
  };

  const handleSave = () => {
    if (!validate()) return;
    dispatch(
      updateUserProfile({
        profile: {
          fullName: fullName.trim(),
          mobile: mobile.trim(),
          email: email.trim(),
        },
        jwt: localStorage.getItem("jwt") || "",
      })
    )
      .unwrap()
      .then(() => setIsEditing(false))
      .catch(() => {});
  };

  const handleCancel = () => {
    setFullName(user.user?.fullName || "");
    setMobile(user.user?.mobile || "");
    setEmail(user.user?.email || "");
    setErrors({ fullName: "", mobile: "", email: "" });
    setIsEditing(false);
  };


  return (
    <div className="flex justify-center py-10">
      <div className="w-full">
        <div className="flex items-center pb-3 justify-between">
          <h1 className="text-2xl font-bold text-gray-600 ">
            Persional Details
          </h1>
          {!isEditing ? (
            <div>
              <Button
                onClick={() => setIsEditing(true)}
                size="small"
                sx={{ borderRadius: "2.9rem" }}
                variant="contained"
                className="w-16 h-16"
              >
                <EditIcon />
              </Button>
            </div>
          ) : null}
        </div>
        <div className="space-y-5">
          <div>
            {!isEditing ? (
              <>
                <ProfileFildCard keys={"Name"} value={user.user?.fullName} />
                <Divider />
                <ProfileFildCard keys={"Email"} value={user.user?.email} />
                <Divider />
                <ProfileFildCard keys={"Mobile"} value={user.user?.mobile} />
              </>
            ) : (
              <div className="space-y-4">
                <TextField
                  fullWidth
                  label="Name"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  size="small"
                  error={Boolean(errors.fullName)}
                  helperText={errors.fullName}
                />
                <TextField
                  fullWidth
                  label="Email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  size="small"
                  error={Boolean(errors.email)}
                  helperText={errors.email}
                />
                <TextField
                  fullWidth
                  label="Mobile"
                  value={mobile}
                  onChange={(e) => setMobile(e.target.value)}
                  size="small"
                  error={Boolean(errors.mobile)}
                  helperText={errors.mobile}
                />
                <div className="flex gap-3">
                  <Button variant="contained" onClick={handleSave}>
                    Save
                  </Button>
                  <Button variant="outlined" onClick={handleCancel}>
                    Cancel
                  </Button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    
    </div>
  );
};

export default UserDetails;
