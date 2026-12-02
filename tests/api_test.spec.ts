import { ApiClient } from '../api/ApiClient';
import { test, expect } from '../fixtures/testFixtures';

test('Verify GET request returns 200 and valid data', async ({ apiClient }) => {
    const getResponse = await apiClient.getUser(1);

    expect(getResponse.status()).toBe(200);

    const getResponseBody = await getResponse.json();
    expect(getResponseBody.id).toBe(1);
    expect(getResponseBody.username).toBe('Bret');
});

test('Verify POST request returns 201 and created', async ({ apiClient }) => {
    const postResponse = await apiClient.createPost('Playwright API Practice', 'API Things', 2);

    expect(postResponse.status()).toBe(201);
    const postResponseBody = await postResponse.json();
    expect(postResponseBody.id).toBeTruthy();
    expect(postResponseBody.userId).toBe(2);
    expect(postResponseBody.body).toBe('API Things');
});

test('Verify PUT request updates entire post and returns 200', async ({ apiClient }) => {

    const putResponse = await apiClient.updatePost(1, 1, 1, 'Completely Updated Title', 'Completely Updated Body');

    expect(putResponse.status()).toBe(200);

    const putResponseBody = await putResponse.json();
    expect(putResponseBody.id).toBe(1);
    expect(putResponseBody.title).toBe('Completely Updated Title');
    expect(putResponseBody.body).toBe('Completely Updated Body');

});


test('Verify PATCH request partially updates post and returns 200', async ({ apiClient }) => {
    const patchResponse = await apiClient.patchPost(1, 'Only PATCH Update');

    expect(patchResponse.status()).toBe(200);
    const patchResponseBody = await patchResponse.json();

    expect(patchResponseBody.title).toBe('Only PATCH Update');
    expect(patchResponseBody.body).toBeTruthy();
});


test('Verify DELETE request is success and returns 200', async ({ apiClient }) => {
    const response = await apiClient.deletePost(1);

    expect(response.status()).toBe(200);
});

test('Verify GET non-existent user returns 404 Not Found', async ({ apiClient }) => {
    // 1. Request a user ID that does not exist on the server (/users/9999)
    const response = await apiClient.getPost(9999);

    // 2. Assert that the server properly rejects it with 404

    console.log('Status:', response.status());
    expect(response.status()).toBe(404);
});



test('Verify API request with Authorization Bearer header', async ({ apiClient }) => {
    // 1. Send a GET request with an options object containing 'headers'

    const response = await apiClient.getPostWithAuth(1, 'my-sample-jwt-token-123');

    // 2. Verify the server accepts the request and returns 200
    expect(response.status()).toBe(200);
});


