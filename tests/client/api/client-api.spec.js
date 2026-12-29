//@ts-check
import { test, expect } from '@playwright/test';
import { API_PRODUCT, LOGIN_ERRORS, USER, WRONG_TOKEN, ORDER } from '../../data/client-data';
import { request } from 'node:http';

test.describe('Login', () => {
    test('E1: login with valid user returns token', async ({ request }) => {
        // send POST to login with USER email and password
        const response = await request.post('/api/ecom/auth/login', {
            data: {
                userEmail: USER.email,
                userPassword: USER.password
            }
        });

        // check: status is 200
        expect(response.status()).toBe(200);

        // read the body (await!)
        const body = await response.json();

        // check: message
        expect(body.message).toBe("Login Successfully");

        // check: token is not empty
        const token = body.token;
        expect(token).toBeTruthy();
    });



    test('E2: login with wrong passwrd', async ({ request }) => {
        // send POST to login with USER email and password
        const response = await request.post('/api/ecom/auth/login', {
            data: {
                userEmail: USER.email,
                userPassword: LOGIN_ERRORS[0].password
            }
        });

        // check: status is 400
        expect(response.status()).toBe(400);

        // read the body (await!)
        const body = await response.json();

        // check: message
        expect(body.message).toBe('Incorrect email or password.');

        // check: there is no token
        const token = body.token;
        expect(token).toBeFalsy();
    });
});


test.describe('Cart', () => {
    test('E3: logged-in user can add a product to the cart', async ({ request }) => {
        // LOGIN
        const loginResponse = await request.post('/api/ecom/auth/login', {
            data: {
                userEmail: USER.email,
                userPassword: USER.password,
            },
        });
        expect(loginResponse.status()).toBe(200);

        const loginBody = await loginResponse.json();
        const token = loginBody.token;
        const userId = loginBody.userId;
        expect(token).toBeTruthy();

        // ADD TO CART
        const cartResponse = await request.post('/api/ecom/user/add-to-cart', {
            headers: {
                Authorization: token,
            },
            data: {
                _id: userId,
                product: API_PRODUCT
            }
        });
        // check: status is 200
        expect(cartResponse.status()).toBe(200);

        // read the body (await!)
        const cartBody = await cartResponse.json();

        // check: message
        expect(cartBody.message).toBe('Product Added To Cart');
    });



    test('E4: add to cart with an invalid token is rejected', async ({ request }) => {
        // LOGIN
        const loginResponse = await request.post('/api/ecom/auth/login', {
            data: {
                userEmail: USER.email,
                userPassword: USER.password,
            },
        });
        expect(loginResponse.status()).toBe(200);

        const loginBody = await loginResponse.json();
        const token = loginBody.token;
        const userId = loginBody.userId;
        expect(token).toBeTruthy();

        // ADD TO CART
        const cartResponse = await request.post('/api/ecom/user/add-to-cart', {
            headers: {
                Authorization: WRONG_TOKEN.token,
            },
            data: {
                _id: userId,
                product: API_PRODUCT
            }
        });
        // check: status is 401
        expect(cartResponse.status()).toBe(401);

        // read the body (await!)
        const cartBody = await cartResponse.json();

        // check: message
        expect(cartBody.message).toBe(WRONG_TOKEN.message);
    });



    test('A2: cart count is at least 1 after adding a product', async ({ request }) => {
        // LOGIN
        const loginResponse = await request.post('/api/ecom/auth/login', {
            data: {
                userEmail: USER.email,
                userPassword: USER.password,
            },
        });
        expect(loginResponse.status()).toBe(200);

        const loginBody = await loginResponse.json();
        const token = loginBody.token;
        const userId = loginBody.userId;
        expect(token).toBeTruthy();


        // ADD TO CART
        const cartResponse = await request.post('/api/ecom/user/add-to-cart', {
            headers: {
                Authorization: token,
            },
            data: {
                _id: userId,
                product: API_PRODUCT
            }
        });
        expect(cartResponse.status()).toBe(200);

        const cartBody = await cartResponse.json();
        expect(cartBody.message).toBe('Product Added To Cart');


        // GET CART COUNT
        const countResponse = await request.get('/api/ecom/user/get-cart-count/6b1658f6f1e24e33a3e70f78', {
            headers: {
                Authorization: token,
            }
        })
        expect(countResponse.status()).toBe(200);

        const countBody = await countResponse.json();
        const count = countBody.count;
        const message = countBody.message;
        expect(count).toBeGreaterThanOrEqual(1);
        expect(message).toBe('Cart Data Found');
    });



    test('A7: product can be removed from the cart', async ({ request }) => {
        // LOGIN
        const loginResponse = await request.post('/api/ecom/auth/login', {
            data: {
                userEmail: USER.email,
                userPassword: USER.password,
            },
        });
        expect(loginResponse.status()).toBe(200);

        const loginBody = await loginResponse.json();
        const token = loginBody.token;
        const userId = loginBody.userId;
        expect(token).toBeTruthy();

        // ADD TO CART
        const cartResponse = await request.post('/api/ecom/user/add-to-cart', {
            headers: {
                Authorization: token,
            },
            data: {
                _id: userId,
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
        const countResponseBefore = await request.get(`/api/ecom/user/get-cart-count/${userId}`, {
            headers: {
                Authorization: token,
            }
        })
        expect(countResponseBefore.status()).toBe(200);

        const countBody = await countResponseBefore.json();
        const countBefore = countBody.count;
        expect(countBefore).toBeGreaterThanOrEqual(1);

        // DELETE PRODUCT FROM CART
        const deleteCartResponse = await request.delete(`/api/ecom/user/remove-from-cart/${userId}/${API_PRODUCT._id}`, {
            headers: {
                Authorization: token,
            },
        });
        expect(deleteCartResponse.status()).toBe(200);

        const cartListBody = await deleteCartResponse.json();
        console.log(cartListBody);
        const cartMessage = cartListBody.message;
        expect(cartMessage).toBe('Product Removed from cart');

        // GET CART COUNT
        const countResponseAfter = await request.get(`/api/ecom/user/get-cart-count/${userId}`, {
            headers: {
                Authorization: token,
            }
        })
        expect(countResponseAfter.status()).toBe(200);

        const countBodyAfter = await countResponseAfter.json();
        expect(countBodyAfter.message).toBe('No Product in Cart');
        // no count = empty cart
        expect(countBodyAfter.count).toBeFalsy();
    });
});


test.describe('Orders', () => {
    test('A1: product list returns products and the count matches', async ({ request }) => {
        // LOGIN
        const loginResponse = await request.post('/api/ecom/auth/login', {
            data: {
                userEmail: USER.email,
                userPassword: USER.password,
            },
        });
        expect(loginResponse.status()).toBe(200);

        const loginBody = await loginResponse.json();
        const token = loginBody.token;
        const userId = loginBody.userId;
        expect(token).toBeTruthy();

        // CHECK NUMBER OF PRODUCTS
        const productCountResponse = await request.post('/api/ecom/product/get-all-products', {
            headers: {
                Authorization: token,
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



    test('A3: logged-in user can create an order', async ({ request }) => {
        // LOGIN
        const loginResponse = await request.post('/api/ecom/auth/login', {
            data: {
                userEmail: USER.email,
                userPassword: USER.password,
            },
        });
        expect(loginResponse.status()).toBe(200);

        const loginBody = await loginResponse.json();
        const token = loginBody.token;
        const userId = loginBody.userId;
        expect(token).toBeTruthy();

        // CREATE ORDER
        const orderResponse = await request.post('/api/ecom/order/create-order', {
            headers: {
                Authorization: token,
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



    test('A4: order details show the created order', async ({ request }) => {
        // LOGIN
        const loginResponse = await request.post('/api/ecom/auth/login', {
            data: {
                userEmail: USER.email,
                userPassword: USER.password,
            },
        });
        expect(loginResponse.status()).toBe(200);

        const loginBody = await loginResponse.json();
        const token = loginBody.token;
        const userId = loginBody.userId;
        expect(token).toBeTruthy();

        // CREATE ORDER
        const orderResponse = await request.post('/api/ecom/order/create-order', {
            headers: {
                Authorization: token,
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


        // ORDER DETAILS        
        const orderDetailsResponse = await request.get(`/api/ecom/order/get-orders-details?id=${ordersId}`, {
            headers: {
                Authorization: token,
            },
        });
        expect(orderDetailsResponse.status()).toBe(200);

        const detailBody = await orderDetailsResponse.json();
        const data = detailBody.data;
        const detailMessage = detailBody.message;

        expect(data._id).toBe(ordersId);
        expect(data.productOrderedId).toBe(API_PRODUCT._id);
        expect(data.productName).toBe(API_PRODUCT.productName);
        expect(data.country).toBe(ORDER.country);
        expect(detailMessage).toBe('Orders fetched for customer Successfully');
    });



    test('A5: new order appears in the customer orders list', async ({ request }) => {
        // LOGIN
        const loginResponse = await request.post('/api/ecom/auth/login', {
            data: {
                userEmail: USER.email,
                userPassword: USER.password,
            },
        });
        expect(loginResponse.status()).toBe(200);

        const loginBody = await loginResponse.json();
        const token = loginBody.token;
        const userId = loginBody.userId;
        expect(token).toBeTruthy();

        // CREATE ORDER
        const orderResponse = await request.post('/api/ecom/order/create-order', {
            headers: {
                Authorization: token,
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

        // ORDERS FOR CUSTOMER
        const ordersForCustomerResponse = await request.get(`/api/ecom/order/get-orders-for-customer/${userId}`, {
            headers: {
                Authorization: token,
            },
        });
        expect(ordersForCustomerResponse.status()).toBe(200);

        // read the body (await!)
        const ordersListBody = await ordersForCustomerResponse.json();
        const messageOrdersForCustomer = ordersListBody.message;
        const ids = ordersListBody.data.map((/** @type {{ _id: string }} */ order) => order._id);

        expect(ids).toContain(ordersId);
        expect(ordersListBody.count).toBe(ordersListBody.data.length);
        expect(messageOrdersForCustomer).toBe('Orders fetched for customer Successfully');
    });



    test('A6: deleted order can no longer be found', async ({ request }) => {
        // LOGIN
        const loginResponse = await request.post('/api/ecom/auth/login', {
            data: {
                userEmail: USER.email,
                userPassword: USER.password,
            },
        });
        expect(loginResponse.status()).toBe(200);

        const loginBody = await loginResponse.json();
        const token = loginBody.token;
        expect(token).toBeTruthy();

        // CREATE ORDER
        const orderResponse = await request.post('/api/ecom/order/create-order', {
            headers: {
                Authorization: token,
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

        // DELETE ORDER
        const deleteOrderResponse = await request.delete(`/api/ecom/order/delete-order/${ordersId}`, {
            headers: {
                Authorization: token,
            },
        });
        expect(deleteOrderResponse.status()).toBe(200);

        const deleteOrederBody = await deleteOrderResponse.json();
        const deleteMessage = deleteOrederBody.message;
        expect(deleteMessage).toBe('Orders Deleted Successfully');

        // ORDER DETAILS        
        const orderDetailsResponse = await request.get(`/api/ecom/order/get-orders-details?id=${ordersId}`, {
            headers: {
                Authorization: token,
            },
        });

        expect(orderDetailsResponse.status()).toBe(400);

        const detailBody = await orderDetailsResponse.json();
        const detailMessage = detailBody.message;

        expect(detailMessage).toBe('Order not found');
    });
});
