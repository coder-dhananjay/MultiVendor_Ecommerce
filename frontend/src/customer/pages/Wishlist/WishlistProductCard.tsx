import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { teal } from "@mui/material/colors";
import type { Product } from "../../../types/productTypes";
import { useAppDispatch, useAppSelector } from "../../../Redux Toolkit/Store";
import { addProductToWishlist } from "../../../Redux Toolkit/Customer/WishlistSlice";
import { Box, Button, Modal } from "@mui/material";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import FavoriteIcon from "@mui/icons-material/Favorite";
import ModeCommentIcon from "@mui/icons-material/ModeComment";
import ChatBot from "../ChatBot/ChatBot";
import { isWishlisted } from "../../../util/isWishlisted";
import "../Products/ProductCard/ProductCard.css";

interface ProductCardProps {
  item: Product;
}

const WishlistProductCard: React.FC<ProductCardProps> = ({ item }) => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { wishlist } = useAppSelector((store) => store);
  const [currentImage, setCurrentImage] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [showChatBot, setShowChatBot] = useState(false);

  const categoryId = item.category?.categoryId ?? "all";

  const handleIconClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.stopPropagation();
    if (item._id) dispatch(addProductToWishlist({ productId: item._id }));
  };

  const handleShowChatBot = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.stopPropagation();
    setShowChatBot(true);
  };

  const handleCloseChatBot = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.stopPropagation();
    setShowChatBot(false);
  };

  useEffect(() => {
    let interval: any;
    if (isHovered) {
      interval = setInterval(() => {
        setCurrentImage((prevImage) => (prevImage + 1) % item.images.length);
      }, 1000);
    } else if (interval) {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [isHovered, item.images.length]);

  return (
    <>
      <div
        onClick={() =>
          navigate(`/product-details/${categoryId}/${item.title}/${item._id}`)
        }
        className="group relative product-card"
      >
        <div
          className="card"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          {item.images.map((image: string, index: number) => (
            <img
              key={index}
              className="card-media object-top"
              src={image}
              alt={`product-${index}`}
              style={{
                transform: `translateX(${(index - currentImage) * 100}%)`,
              }}
            />
          ))}

          {isHovered && (
            <div className="indicator flex flex-col items-center space-y-2">
              <div className="flex gap-4">
                {item.images.map((_, index: number) => (
                  <button
                    key={index}
                    className={`indicator-button ${
                      index === currentImage ? "active" : ""
                    }`}
                    onClick={(event) => {
                      event.stopPropagation();
                      setCurrentImage(index);
                    }}
                  />
                ))}
              </div>

              <div className="flex gap-3">
                {wishlist.wishlist && (
                  <Button
                    variant="contained"
                    color="secondary"
                    sx={{ zIndex: 10 }}
                    className=" z-50"
                    onClick={handleIconClick}
                  >
                    {isWishlisted(wishlist.wishlist, item) ? (
                      <FavoriteIcon sx={{ color: teal[500] }} />
                    ) : (
                      <FavoriteBorderIcon sx={{ color: "gray" }} />
                    )}
                  </Button>
                )}
                <Button
                  onClick={handleShowChatBot}
                  color="secondary"
                  variant="contained"
                >
                  <ModeCommentIcon sx={{ color: teal[500] }} />
                </Button>
              </div>
            </div>
          )}
        </div>

        <div className="details space-y-1 group-hover-effect rounded-md">
          <div className="name space-y ">
            <h1 className="font-semibold text-lg">
              {item.seller?.businessDetails?.businessName}
            </h1>
            <p className="">{item.title}</p>
          </div>
          <div className="price flex items-center gap-3 ">
            <span className="font-semibold text-gray-800">
              ₹{item.sellingPrice}
            </span>
            <span className="text thin-line-through text-gray-400 ">
             ₹{item.mrpPrice}
            </span>
            <span className="discount text-[#00927c] font-semibold">
              {item.discountPercent}% off
            </span>
          </div>
        </div>

      </div>

      {showChatBot && (
        <section className="absolute left-16 top-0">
          <Modal
            open={true}
            onClose={handleCloseChatBot}
            aria-labelledby="modal-modal-title"
            aria-describedby="modal-modal-description"
          >
            <Box
              sx={{
                position: "absolute",
                top: "50%",
                left: "50%",
                transform: "translate(-50%, -50%)",
                width: "auto",
                borderRadius: ".5rem",
                boxShadow: 24,
              }}
            >
              <ChatBot handleClose={handleCloseChatBot} productId={item._id} />
            </Box>
          </Modal>
        </section>
      )}
    </>
  );
};

export default WishlistProductCard;
