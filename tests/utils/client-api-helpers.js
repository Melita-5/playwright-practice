//@ts-check


/**
 * Calls get-cart-count and returns the response. 
 * @param {import('@playwright/test').APIRequestContext} request 
 * @param {string} token
 * @param {string} userId
*/
export async function getCartCount(request, token, userId) {
    return await request.get(`/api/ecom/user/get-cart-count/${userId}`, {
        headers: {
            Authorization: token,
        },
    })
};
