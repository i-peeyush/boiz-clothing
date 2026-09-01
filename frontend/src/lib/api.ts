const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000";

class ApiClient {
  private baseUrl: string;
  private token: string | null = null;

  constructor(baseUrl: string) {
    this.baseUrl = baseUrl;
  }

  setToken(token: string | null) {
    this.token = token;
  }

  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<T> {
    const headers: HeadersInit = {
      "Content-Type": "application/json",
      ...options.headers,
    };

    if (this.token) {
      (headers as Record<string, string>)["Authorization"] = `Bearer ${this.token}`;
    }

    const response = await fetch(`${this.baseUrl}/api${endpoint}`, {
      ...options,
      headers,
    });

    if (!response.ok) {
      const error = await response.json().catch(() => ({ error: "Request failed" }));
      throw new ApiError(response.status, error.error || "Request failed", error.details);
    }

    if (response.status === 204) {
      return undefined as T;
    }

    return response.json();
  }

  get<T>(endpoint: string, params?: Record<string, string | number | boolean | undefined | null>) {
    if (!params) return this.request<T>(endpoint, { method: "GET" });
    const cleanParams = new URLSearchParams();
    Object.entries(params).forEach(([key, val]) => {
      if (val !== undefined && val !== null && val !== "") {
        cleanParams.append(key, String(val));
      }
    });
    const queryString = cleanParams.toString();
    const url = queryString ? `${endpoint}?${queryString}` : endpoint;
    return this.request<T>(url, { method: "GET" });
  }

  post<T>(endpoint: string, data?: any) {
    return this.request<T>(endpoint, {
      method: "POST",
      body: data ? JSON.stringify(data) : undefined,
    });
  }

  put<T>(endpoint: string, data?: any) {
    return this.request<T>(endpoint, {
      method: "PUT",
      body: data ? JSON.stringify(data) : undefined,
    });
  }

  patch<T>(endpoint: string, data?: any) {
    return this.request<T>(endpoint, {
      method: "PATCH",
      body: data ? JSON.stringify(data) : undefined,
    });
  }

  delete<T>(endpoint: string) {
    return this.request<T>(endpoint, { method: "DELETE" });
  }
}

export class ApiError extends Error {
  constructor(
    public status: number,
    message: string,
    public details?: any
  ) {
    super(message);
    this.name = "ApiError";
  }
}

export const api = new ApiClient(API_URL);

// Products API
export const productsApi = {
  getAll: (filters?: Record<string, string>) =>
    api.get("/products", filters),
  getBySlug: (slug: string) =>
    api.get(`/products/${slug}`),
  getById: (id: string) =>
    api.get(`/products/id/${id}`),
  search: (q: string) =>
    api.get("/products/search", { q }),
  getRelated: (id: string, limit = 4) =>
    api.get(`/products/${id}/related`, { limit: String(limit) }),
  getHomepageData: () =>
    api.get("/products/homepage"),
  getCategories: () =>
    api.get("/products/categories"),
  getCollections: () =>
    api.get("/products/collections"),
};

// Orders API
export const ordersApi = {
  validateCoupon: (code: string, subtotal: number) =>
    api.post("/orders/validate-coupon", { code, subtotal }),
  create: (items: any[], checkoutData: any) =>
    api.post("/orders", { items, checkoutData }),
  getAll: () =>
    api.get("/orders"),
  getByNumber: (orderNumber: string) =>
    api.get(`/orders/${orderNumber}`),
  cancel: (orderId: string) =>
    api.post(`/orders/${orderId}/cancel`),
  createReturn: (orderId: string, reason: string, type = "RETURN") =>
    api.post("/orders/returns", { orderId, reason, type }),
  subscribeNewsletter: (email: string) =>
    api.post("/orders/newsletter", { email }),
  trackAbandonedCart: (items: any[], total: number, email?: string, sessionId?: string) =>
    api.post("/orders/abandoned-cart", { items, total, email, sessionId }),
};

// Addresses API
export const addressesApi = {
  getAll: () =>
    api.get("/addresses"),
  create: (data: any) =>
    api.post("/addresses", data),
  update: (id: string, data: any) =>
    api.put(`/addresses/${id}`, data),
  delete: (id: string) =>
    api.delete(`/addresses/${id}`),
  setDefault: (id: string) =>
    api.post(`/addresses/${id}/default`),
};

// Reviews API
export const reviewsApi = {
  create: (data: any) =>
    api.post("/reviews", data),
  addToRecentlyViewed: (productId: string, sessionId?: string) =>
    api.post("/reviews/recently-viewed", { productId, sessionId }),
  getRecentlyViewed: (sessionId?: string) =>
    api.get("/reviews/recently-viewed", sessionId ? { sessionId } : undefined),
  getRecommendations: (productIds: string[]) =>
    api.post("/reviews/recommendations", { productIds }),
  getSizeRecommendation: (productId: string, height?: number, weight?: number) =>
    api.get(`/reviews/size/${productId}`, {
      ...(height !== undefined ? { height: String(height) } : {}),
      ...(weight !== undefined ? { weight: String(weight) } : {}),
    }),
};

// Notifications API
export const notificationsApi = {
  getAll: () =>
    api.get("/notifications"),
  markAsRead: (id: string) =>
    api.patch(`/notifications/${id}/read`),
  markAllAsRead: () =>
    api.post("/notifications/read-all"),
};

// Admin API
export const adminApi = {
  getStats: () =>
    api.get("/admin/stats"),
  getOrders: (filters?: { status?: string; paymentStatus?: string }) =>
    api.get("/admin/orders", filters),
  getCustomers: () =>
    api.get("/admin/customers"),
  exportOrders: () =>
    api.get("/admin/orders/export"),
  updateSettings: (data: any) =>
    api.put("/admin/settings", data),
  createBanner: (data: any) =>
    api.post("/admin/banners", data),
  deleteBanner: (id: string) =>
    api.delete(`/admin/banners/${id}`),
  createCategory: (data: any) =>
    api.post("/admin/categories", data),
  deleteCategory: (id: string) =>
    api.delete(`/admin/categories/${id}`),
  createCollection: (data: any) =>
    api.post("/admin/collections", data),
  deleteCollection: (id: string) =>
    api.delete(`/admin/collections/${id}`),
  refundOrder: (orderId: string) =>
    api.post(`/admin/orders/${orderId}/refund`),
  updateOrderStatus: (id: string, status: string) =>
    api.patch(`/admin/orders/${id}/status`, { status }),
  updateHomepageSection: (key: string, data: any) =>
    api.put(`/admin/homepage/${key}`, data),
  addProductImage: (productId: string, url: string, alt?: string) =>
    api.post(`/admin/products/${productId}/images`, { url, alt }),
  addProductVideo: (productId: string, url: string) =>
    api.post(`/admin/products/${productId}/videos`, { url }),
  getCoupons: () =>
    api.get("/admin/coupons"),
  createCoupon: (data: any) =>
    api.post("/admin/coupons", data),
  toggleCoupon: (id: string, isActive: boolean) =>
    api.patch(`/admin/coupons/${id}`, { isActive }),
  deleteCoupon: (id: string) =>
    api.delete(`/admin/coupons/${id}`),
  getInventory: () =>
    api.get("/admin/inventory"),
  updateInventory: (variantId: string, stock: number) =>
    api.put(`/admin/inventory/${variantId}`, { stock }),
  getReturns: () =>
    api.get("/admin/returns"),
  updateReturnStatus: (returnId: string, status: string, notes?: string) =>
    api.put(`/admin/returns/${returnId}`, { status, notes }),
  getReviews: () =>
    api.get("/admin/reviews"),
  deleteReview: (reviewId: string) =>
    api.delete(`/admin/reviews/${reviewId}`),
  createProduct: (data: any) =>
    api.post("/admin/products", data),
  updateProduct: (id: string, data: any) =>
    api.put(`/admin/products/${id}`, data),
  deleteProduct: (id: string) =>
    api.delete(`/admin/products/${id}`),
  makeUserAdmin: (email: string) =>
    api.post("/admin/users/admin", { email }),
};

// Upload API
export const uploadApi = {
  getSignature: () =>
    api.get("/upload/signature"),
  upload: (url: string, folder?: string) =>
    api.post("/upload", { url, folder }),
};