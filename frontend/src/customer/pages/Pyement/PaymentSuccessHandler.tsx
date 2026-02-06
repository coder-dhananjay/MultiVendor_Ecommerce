import { Alert, Backdrop, Button, CircularProgress } from "@mui/material";
import { useEffect, useRef, useState } from "react";
import { useAppDispatch } from "../../../Redux Toolkit/Store";
import { paymentSuccess } from "../../../Redux Toolkit/Customer/OrderSlice";
import {
    clearSelectedCartItemIds,
    fetchUserCart,
} from "../../../Redux Toolkit/Customer/CartSlice";
import { useLocation, useNavigate, useParams } from "react-router-dom";

const PaymentSuccessHandler = () => {
    const dispatch = useAppDispatch();
    const location = useLocation();
    const navigate=useNavigate();
    const { orderId } = useParams();
    const hasProcessedRef = useRef(false);
    const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
    const [errorMessage, setErrorMessage] = useState("");

    const getQueryParam = (key: string): string | null => {
        const params = new URLSearchParams(location.search);
        return params.get(key);
    };
    const paymentId = getQueryParam("razorpay_payment_id");
    const paymentLinkId = getQueryParam("razorpay_payment_link_id");
    const isCod = getQueryParam("cod") === "true";

    useEffect(() => {
        if (hasProcessedRef.current) return;
        hasProcessedRef.current = true;

        if (isCod) {
            setStatus("success");
            dispatch(fetchUserCart(localStorage.getItem("jwt") || ""));
            dispatch(clearSelectedCartItemIds());
            setTimeout(() => navigate("/account/orders"), 2000);
            return;
        }
        if (paymentId) {
            dispatch(
                paymentSuccess({
                    paymentId,
                    paymentLinkId: paymentLinkId || "",
                    jwt: localStorage.getItem("jwt") || "",
                    orderId: orderId || "",
                })
            )
                .unwrap()
                .then(() => {
                    setStatus("success");
                    dispatch(fetchUserCart(localStorage.getItem("jwt") || ""));
                    dispatch(clearSelectedCartItemIds());
                    setTimeout(() => navigate("/account/orders"), 2000);
                })
                .catch((error) => {
                    setStatus("error");
                    setErrorMessage(
                        typeof error === "string" ? error : "Payment failed"
                    );
                });
        } else {
            setStatus("error");
            setErrorMessage("Missing payment confirmation from Razorpay.");
        }
    }, [paymentId, isCod, orderId]);


    return (
        <div className="min-h-[90vh] flex justify-center items-center">
            {status === "success" ? (
                <div className="bg-primary-color text-white p-8 w-[90%] lg:w-[25%] border rounded-md h-[40vh] flex flex-col gap-7 items-center justify-center">
                    <h1 className="text-3xl font-semibold">Congratulations!</h1>
                    <h1 className="text-2xl font-semibold">Your Order Get Success</h1>
                    <div>
                        <Button onClick={()=>navigate("/account/orders")} color="secondary" variant="contained">
                            View Orders
                        </Button>
                    </div>
                    <p className="text-sm">Redirecting to orders...</p>
                </div>
            ) : status === "error" ? (
                <div className="w-[90%] lg:w-[35%]">
                    <Alert severity="error">{errorMessage}</Alert>
                </div>
            ) : (
                <Backdrop
                    sx={{ color: "#fff", zIndex: (theme) => theme.zIndex.drawer + 1 }}
                    open={true}
                >
                    <CircularProgress color="inherit" />
                </Backdrop>
            )}
        </div>
    );
};

export default PaymentSuccessHandler;
