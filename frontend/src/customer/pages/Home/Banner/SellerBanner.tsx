import { Button } from "@mui/material";
import StorefrontIcon from "@mui/icons-material/Storefront";
import { useNavigate } from "react-router-dom";

import {images} from "../../../../assets/images";

const SellerBanner = () => {
  const navigate = useNavigate();

  return (
    <div className="relative bg-[#E6E9F2] rounded-xl py-8 isolate">
      
      {/* ================= MOBILE ================= */}
      <div className="flex md:hidden items-center justify-between px-4 gap-4">
        <img
          src={images.jblSoundbox}
          alt="jbl_soundbox_image"
          className="hidden min-[501px]:block w-20 sm:w-24 object-contain"
        />

        <div className="flex-1 text-center space-y-4">
          <h1 className="text-lg font-semibold whitespace-nowrap">
            Sell Your Product
          </h1>

          <p className="text-sm">
            With <strong className="logo">Zopit</strong>
          </p>

          <Button
            onClick={() => navigate("/become-seller")}
            startIcon={<StorefrontIcon />}
            variant="contained"
            size="small"
          >
            Become Seller
          </Button>
        </div>

        <img
          src={images.smController}
          alt="seller_banner_mobile"
          className="w-24 sm:w-28 object-contain"
        />
      </div>

      {/* ================= DESKTOP ================= */}
      <div className="hidden md:flex items-stretch justify-between px-6 md:px-10 lg:px-16 xl:px-20 gap-6">
        
        {/* Left Image */}
        <div className="flex items-end">
          <img
            src={images.jblSoundbox}
            alt="jbl_soundbox_image"
            className="w-28 md:w-32 lg:w-44 xl:w-48 object-contain"
          />
        </div>

        {/* Center Content */}
        <div className="text-center space-y-5 flex-shrink-0 self-center text-[#374151]">
          <h1 className="text-2xl md:text-3xl lg:text-4xl font-semibold whitespace-nowrap">
            Sell Your Product
          </h1>

          <p className="text-base md:text-lg lg:text-xl">
            With{" "}
            <strong className="logo text-lg md:text-2xl lg:text-3xl">
              Zopit
            </strong>
          </p>

          <Button
            onClick={() => navigate("/become-seller")}
            startIcon={<StorefrontIcon />}
            variant="contained"
          >
            Become Seller
          </Button>
        </div>

        {/* Right Image — ANCHORED TO BOTTOM */}
        <div className="flex items-end">
          <img
            src={images.mdController}
            alt="md_controller_image"
            className="w-32 md:w-40 lg:w-56 xl:w-64 object-contain"
          />
        </div>
      </div>
    </div>
  );
};

export default SellerBanner;
