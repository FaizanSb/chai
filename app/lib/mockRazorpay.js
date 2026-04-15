const mockRazorpay = {
    orders: {
        create: async({amount, currency,})=>{
            return {
                id: "order_mock_" + Date.now(),
                amount,
                currency,
                status: "created",
            };
        },
    },
}

export default mockRazorpay;