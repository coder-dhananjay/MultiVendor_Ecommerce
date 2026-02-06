import { useEffect, useState } from "react";
import ChatBubbleIcon from "@mui/icons-material/ChatBubble";
import { Backdrop, Button, CircularProgress } from "@mui/material";
import ChatBot from "../ChatBot/ChatBot";
import { useAppSelector } from "../../../Redux Toolkit/Store";
import DealSlider from "./Deals/DealSlider";
import HeaderSlider from "./Banner/HeaderSlider";
import SellerBanner from "./Banner/SellerBanner";
import ProductCard from "../Products/ProductCard/ProductCard";
import { api } from "../../../Config/Api";
import type { Product } from "../../../types/productTypes";

const Home = () => {
  const [showChatBot, setShowChatBot] = useState(false);
  const [latestProducts, setLatestProducts] = useState<Product[]>([]);
  const [latestLoading, setLatestLoading] = useState(false);
  const { homePage } = useAppSelector((store) => store);

  const handleShowChatBot = () => {
    setShowChatBot(!showChatBot);
  };
  const handleCloseChatBot = () => {
    setShowChatBot(false);
  };

  const getCategoryId = (product: Product) => {
    const category: any = product.category;
    return category?.categoryId || category || "all";
  };

  useEffect(() => {
    const fetchLatestProducts = async () => {
      setLatestLoading(true);
      try {
        const [page0, page1] = await Promise.all([
          api.get("/products", { params: { pageNumber: 0 } }),
          api.get("/products", { params: { pageNumber: 1 } }),
        ]);
        const combined: Product[] = [
          ...(page0.data?.content || []),
          ...(page1.data?.content || []),
        ];
        const sorted = combined
          .slice()
          .sort(
            (a, b) =>
              new Date(b.createdAt || 0).getTime() -
              new Date(a.createdAt || 0).getTime()
          )
          .slice(0, 16);
        setLatestProducts(sorted);
      } catch (error) {
        console.log("latest products error", error);
        setLatestProducts([]);
      } finally {
        setLatestLoading(false);
      }
    };

    fetchLatestProducts();
  }, []);
  return (
    <>
      {!homePage.loading ? (
        <div className="space-y-5 lg:space-y-10 relative">
          {
            <section className="px-4 md:px-10 lg:px-[80px]">
              <HeaderSlider />
            </section>
          }

          {homePage.homePageData?.deals && (
            <section className="pt-10">
              <h1 className="text-center text-lg lg:text-4xl font-bold text-[#00927c] pb-5 lg:pb-10">
                Today's Deals
              </h1>
              <DealSlider />
            </section>
          )}

          <section className="pt-6 px-4 md:px-10 lg:px-[80px]">
            <h1 className="text-center text-lg lg:text-4xl font-bold text-[#00927c] pb-5 lg:pb-10">
              Latest Products
            </h1>
            {latestLoading ? (
              <div className="flex justify-center py-10">
                <CircularProgress color="inherit" />
              </div>
            ) : latestProducts.length > 0 ? (
              <div className="product-grid gap-6">
                {latestProducts.map((item: Product) => (
                  <ProductCard
                    key={item._id}
                    item={item}
                    categoryId={getCategoryId(item)}
                  />
                ))}
              </div>
            ) : (
              <p className="text-center text-gray-500">
                No recent products found.
              </p>
            )}
          </section>

          <section className="px-4 md:px-10 lg:px-[80px]">
            <SellerBanner />
          </section>

          <section className="fixed bottom-10 right-10">
            {showChatBot ? (
              <ChatBot handleClose={handleCloseChatBot} />
            ) : (
              <Button
                onClick={handleShowChatBot}
                sx={{ borderRadius: "2rem" }}
                variant="contained"
                className="h-16 w-16  flex justify-center items-center rounded-full"
              >
                <ChatBubbleIcon sx={{ color: "white", fontSize: "2rem" }} />
              </Button>
            )}
          </section>
        </div>
      ) : (
        <Backdrop open={true}>
          <CircularProgress color="inherit" />
        </Backdrop>
      )}
    </>
  );
};

export default Home;
