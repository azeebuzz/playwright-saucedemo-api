import { APIRequestContext } from '@playwright/test';

export class ApiClient {
    readonly request: APIRequestContext;
    readonly baseURL: string;

    constructor(request: APIRequestContext) {
        this.request = request;
        this.baseURL = process.env.API_BASE_URL!;
    }

    async getUser(userId: number) {
        return await this.request.get(`${this.baseURL}/users/${userId}`);
    }

    async createPost(title: string, body: string, userId: number) {
        return await this.request.post(`${this.baseURL}/posts`, {
            data: { title, body, userId },
        });
    }

    async updatePost(urlId: number, id: number, userId: number, title: string, body: string) {
        return await this.request.put(`${this.baseURL}/posts/${urlId}`, {
            data: { id, userId, title, body },
        });
    }

    async patchPost(postId: number, title: string) {
        return await this.request.patch(`${this.baseURL}/posts/${postId}`, {
            data: { title },
        });
    }

    async deletePost(postId: number) {
        return await this.request.delete(`${this.baseURL}/posts/${postId}`);
    }

    async getPost(postId: number) {
        return await this.request.get(`${this.baseURL}/posts/${postId}`);
    }

    async getPostWithAuth(postId: number, token: string) {
        return await this.request.get(`${this.baseURL}/posts/${postId}`, {
            headers: {
                'Authorization': `Bearer ${token}`,
                'Accept': 'application/json',
            },
        });
    }
}
