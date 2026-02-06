import { Box } from "@mui/material";
import { useEffect, useMemo, useState } from "react";
import FiberManualRecordIcon from "@mui/icons-material/FiberManualRecord";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import { formatDate } from "../../util/fomateDate";

const addDays = (date: Date, days: number) => {
    const next = new Date(date);
    next.setDate(next.getDate() + days);
    return next;
};

const currentStep = 2; 

const OrderStepper = ({ orderStatus, orderDate }: any) => {
    const baseDate = useMemo(() => {
        const parsed = orderDate ? new Date(orderDate) : new Date();
        return isNaN(parsed.getTime()) ? new Date() : parsed;
    }, [orderDate]);

    const steps = useMemo(
        () => [
            { name: "Order Placed", description: `on ${formatDate(baseDate)}`, value: "PLACED" },
            { name: "Packed", description: "Item Packed in Dispatch Warehouse", value: "CONFIRMED" },
            { name: "Shipped", description: `on ${formatDate(addDays(baseDate, 2))}`, value: "SHIPPED" },
            { name: "Arriving", description: `on ${formatDate(addDays(baseDate, 4))}`, value: "ARRIVING" },
            { name: "Arrived", description: `on ${formatDate(addDays(baseDate, 4))}`, value: "DELIVERED" },
        ],
        [baseDate]
    );

    const canceledStep = useMemo(
        () => [
            { name: "Order Placed", description: `on ${formatDate(baseDate)}`, value: "PLACED" },
            { name: "Order Canceled", description: `on ${formatDate(baseDate)}`, value: "CANCELLED" },
        ],
        [baseDate]
    );

    const [statusStep, setStatusStep] = useState(steps);

    useEffect(() => {

        if (orderStatus === "CANCELLED") {
            setStatusStep(canceledStep);
        } else {
            setStatusStep(steps);
        }

        // setCurrentStep(orderStatus==='Canceled'? canceledStep : steps)
// .slice(0,orderStatus==="CANCELLED"?steps.length:steps.length-1)
    }, [orderStatus, steps, canceledStep])
    return (
        <Box className=" mx-auto my-10">
            {statusStep.map((step, index) => (
                <>
                    <div key={index} className={` flex   px-4 `}>
                        <div className="flex flex-col items-center">
                            <Box
                                sx={{ zIndex: -1 }}
                                className={` w-8 h-8 rounded-full flex items-center justify-center z-10 ${index <= currentStep
                                        ? " bg-gray-200 text-teal-500"
                                        : "bg-gray-300 text-gray-600"
                                    }  `}
                            >
                                {step.value === orderStatus ? (
                                    <CheckCircleIcon />
                                ) : (
                                    <FiberManualRecordIcon sx={{ zIndex: -1 }} />
                                )}
                            </Box>
                            {index < statusStep.length - 1 && (
                                <div
                                    className={`border h-20 w-[2px] ${index < currentStep
                                            ? " bg-teal-500"
                                            : "bg-gray-300 text-gray-600"
                                        }`}
                                ></div>
                            )}
                        </div>

                        <div className={`ml-2 w-full`}>
                            <div
                                className={` ${ step.value===orderStatus
                                        ? " bg-primary-color p-2 text-white font-medium rounded-md -translate-y-3"
                                        : ""
                                    } ${(orderStatus==="CANCELLED" && step.value===orderStatus)?"bg-red-500":""} w-full`}
                            >
                                <p
                                    className={`
                           
                            `}
                                >
                                    {step.name}
                                </p>
                                <p className={` ${step.value===orderStatus
                                        ? " text-gray-200"
                                        : "text-gray-500"
                                    } text-xs `}>{step.description}</p>
                            </div>
                        </div>
                    </div>
                </>
            ))}
        </Box>
    );
};

export default OrderStepper;
