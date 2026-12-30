//@ts-check
import { test, expect } from '../../fixtures/client-fixtures';
import { API_PRODUCT, LOGIN_ERRORS, USER, WRONG_TOKEN, ORDER } from '../../data/client-data';
import { request } from 'node:http';


test('A2: cart count is at least 1 after adding a product', async ({ request, apiLogin }) => {
    // ADD TO CART
    const cartResponse = await request.post('/api/ecom/user/add-to-cart', {
        headers: {
            Authorization: apiLogin.token,
        },
        data: {
            _id: apiLogin.userId,
            product: API_PRODUCT
        }
    });
    expect(cartResponse.status()).toBe(200);

    const cartBody = await cartResponse.json();
    expect(cartBody.message).toBe('Product Added To Cart');


    // GET CART COUNT
    const countResponse = await request.get('/api/ecom/user/get-cart-count/6b1658f6f1e24e33a3e70f78', {
        headers: {
            Authorization: apiLogin.token,
        }
    })
    expect(countResponse.status()).toBe(200);

    const countBody = await countResponse.json();
    const count = countBody.count;
    const message = countBody.message;
    expect(count).toBeGreaterThanOrEqual(1);
    expect(message).toBe('Cart Data Found');
});



test('A7: product can be removed from the cart', async ({ request, apiLogin }) => {
    // ADD TO CART
    const cartResponse = await request.post('/api/ecom/user/add-to-cart', {
        headers: {
            Authorization: apiLogin.token,
        },
        data: {
            _id: apiLogin.userId,
            product: API_PRODUCT
        }
    });
    // check: status is 200
    expect(cartResponse.status()).toBe(200);

    // read the body (await!)
    const cartBody = await cartResponse.json();

    // check: message
    expect(cartBody.message).toBe('Product Added To Cart');


    // GET CART COUNT
    const countResponseBefore = await request.get(`/api/ecom/user/get-cart-count/${apiLogin.userId}`, {
        headers: {
            Authorization: apiLogin.token,
        }
    })
    expect(countResponseBefore.status()).toBe(200);

    const countBody = await countResponseBefore.json();
    const countBefore = countBody.count;
    expect(countBefore).toBeGreaterThanOrEqual(1);

    // DELETE PRODUCT FROM CART
    const deleteCartResponse = await request.delete(`/api/ecom/user/remove-from-cart/${apiLogin.userId}/${API_PRODUCT._id}`, {
        headers: {
            Authorization: apiLogin.token,
        },
    });
    expect(deleteCartResponse.status()).toBe(200);

    const cartListBody = await deleteCartResponse.json();
    console.log(cartListBody);
    const cartMessage = cartListBody.message;
    expect(cartMessage).toBe('Product Removed from cart');

    // GET CART COUNT
    const countResponseAfter = await request.get(`/api/ecom/user/get-cart-count/${apiLogin.userId}`, {
        headers: {
            Authorization: apiLogin.token,
        }
    })
    expect(countResponseAfter.status()).toBe(200);

    const countBodyAfter = await countResponseAfter.json();
    expect(countBodyAfter.message).toBe('No Product in Cart');
    // no count = empty cart
    expect(countBodyAfter.count).toBeFalsy();
});


test('A1: product list returns products and the count matches', async ({ request, apiLogin }) => {
    // CHECK NUMBER OF PRODUCTS
    const productCountResponse = await request.post('/api/ecom/product/get-all-products', {
        headers: {
            Authorization: apiLogin.token,
        },
        data: {
            productName: "",
            minPrice: null,
            maxPrice: null,
            productCategory: [],
            productSubCategory: [],
            productFor: []
        },
    });
    expect(productCountResponse.status()).toBe(200);

    const peroductBody = await productCountResponse.json();
    const count = peroductBody.count;
    const message = peroductBody.message;
    const data = peroductBody.data;

    expect(count).toBeGreaterThan(0);
    expect(data.length).toBe(count)
    expect(message).toBe('All Products fetched Successfully');
});



test('A3: logged-in user can create an order', async ({ request, apiLogin }) => {
    // CREATE ORDER
    const orderResponse = await request.post('/api/ecom/order/create-order', {
        headers: {
            Authorization: apiLogin.token,
        },
        data: {
            orders: [
                {
                    country: ORDER.country,
                    productOrderedId: API_PRODUCT._id,
                }
            ]
        }
    });
    expect(orderResponse.status()).toBe(201);

    // read the body (await!)
    const orderBody = await orderResponse.json();
    const ordersId = orderBody.orders[0];
    const productOrderId = orderBody.productOrderId;
    const message = orderBody.message;

    expect(ordersId).toBeTruthy();
    expect(productOrderId).toContain(API_PRODUCT._id);
    expect(message).toBe('Order Placed Successfully');
});



test('A4: order details show the created order', async ({ request, apiLogin, apiOrderId }) => {
    // ORDER DETAILS        
    const orderDetailsResponse = await request.get(`/api/ecom/order/get-orders-details?id=${apiOrderId}`, {
        headers: {
            Authorization: apiLogin.token,
        },
    });
    expect(orderDetailsResponse.status()).toBe(200);

    const detailBody = await orderDetailsResponse.json();
    const data = detailBody.data;
    const detailMessage = detailBody.message;

    expect(data._id).toBe(apiOrderId);
    expect(data.productOrderedId).toBe(API_PRODUCT._id);
    expect(data.productName).toBe(API_PRODUCT.productName);
    expect(data.country).toBe(ORDER.country);
    expect(detailMessage).toBe('Orders fetched for customer Successfully');
});



test('A5: new order appears in the customer orders list', async ({ request, apiLogin, apiOrderId }) => {
    // ORDERS FOR CUSTOMER
    const ordersForCustomerResponse = await request.get(`/api/ecom/order/get-orders-for-customer/${apiLogin.userId}`, {
        headers: {
            Authorization: apiLogin.token,
        },
    });
    expect(ordersForCustomerResponse.status()).toBe(200);

    // read the body (await!)
    const ordersListBody = await ordersForCustomerResponse.json();
    const messageOrdersForCustomer = ordersListBody.message;
    const ids = ordersListBody.data.map((/** @type {{ _id: string }} */ order) => order._id);

    expect(ids).toContain(apiOrderId);
    expect(ordersListBody.count).toBe(ordersListBody.data.length);
    expect(messageOrdersForCustomer).toBe('Orders fetched for customer Successfully');
});



test('A6: deleted order can no longer be found', async ({ request, apiLogin, apiOrderId }) => {
    // DELETE ORDER
    const deleteOrderResponse = await request.delete(`/api/ecom/order/delete-order/${apiOrderId}`, {
        headers: {
            Authorization: apiLogin.token,
        },
    });
    expect(deleteOrderResponse.status()).toBe(200);

    const deleteOrederBody = await deleteOrderResponse.json();
    const deleteMessage = deleteOrederBody.message;
    expect(deleteMessage).toBe('Orders Deleted Successfully');

    // ORDER DETAILS        
    const orderDetailsResponse = await request.get(`/api/ecom/order/get-orders-details?id=${apiOrderId}`, {
        headers: {
            Authorization: apiLogin.token,
        },
    });

    expect(orderDetailsResponse.status()).toBe(400);

    const detailBody = await orderDetailsResponse.json();
    const detailMessage = detailBody.message;

    expect(detailMessage).toBe('Order not found');
});
