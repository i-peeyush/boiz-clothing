import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  productsApi,
  ordersApi,
  addressesApi,
  reviewsApi,
  notificationsApi,
  adminApi,
  uploadApi,
} from "@/lib/api";
import type {
  Product,
  Order,
  Address,
  Review,
  Category,
  Collection,
  Coupon,
  Banner,
  HomepageSection,
  SiteSettings,
  PaginatedResponse,
} from "@/types";

export function useProducts(filters?: Record<string, string>) {
  return useQuery<any>({
    queryKey: ["products", filters],
    queryFn: () => (productsApi.getAll(filters) as any),
  });
}

export function useProduct(slug: string) {
  return useQuery<any>({
    queryKey: ["product", slug],
    queryFn: () => (productsApi.getBySlug(slug) as any),
    enabled: !!slug,
  });
}

export function useProductById(id: string) {
  return useQuery<any>({
    queryKey: ["product", "id", id],
    queryFn: () => (productsApi.getById(id) as any),
    enabled: !!id,
  });
}

export function useSearchProducts(q: string) {
  return useQuery<any>({
    queryKey: ["products", "search", q],
    queryFn: () => (productsApi.search(q) as any),
    enabled: q.length > 0,
  });
}

export function useRelatedProducts(id: string, limit = 4) {
  return useQuery<any>({
    queryKey: ["products", "related", id, limit],
    queryFn: () => (productsApi.getRelated(id, limit) as any),
    enabled: !!id,
  });
}

export function useHomepageData() {
  return useQuery({
    queryKey: ["homepage"],
    queryFn: () => (productsApi.getHomepageData() as any),
  });
}

export function useCategories() {
  return useQuery<any>({
    queryKey: ["categories"],
    queryFn: () => (productsApi.getCategories() as any),
  });
}

export function useCollections() {
  return useQuery<any>({
    queryKey: ["collections"],
    queryFn: () => (productsApi.getCollections() as any),
  });
}

export function useOrders() {
  return useQuery<any>({
    queryKey: ["orders"],
    queryFn: () => (ordersApi.getAll() as any),
  });
}

export function useOrder(orderNumber: string) {
  return useQuery<any>({
    queryKey: ["order", orderNumber],
    queryFn: () => (ordersApi.getByNumber(orderNumber) as any),
    enabled: !!orderNumber,
  });
}

export function useAddresses() {
  return useQuery<any>({
    queryKey: ["addresses"],
    queryFn: () => (addressesApi.getAll() as any),
  });
}

export function useNotifications() {
  return useQuery<any>({
    queryKey: ["notifications"],
    queryFn: () => (notificationsApi.getAll() as any),
  });
}

export function useCreateOrder() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ items, checkoutData }: { items: any[]; checkoutData: any }) =>
      ordersApi.create(items, checkoutData),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["orders"] });
      queryClient.invalidateQueries({ queryKey: ["cart"] });
    },
  });
}

export function useValidateCoupon() {
  return useMutation({
    mutationFn: ({ code, subtotal }: { code: string; subtotal: number }) =>
      ordersApi.validateCoupon(code, subtotal),
  });
}

export function useCreateAddress() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: any) => addressesApi.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["addresses"] });
    },
  });
}

export function useUpdateAddress() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: any }) =>
      addressesApi.update(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["addresses"] });
    },
  });
}

export function useDeleteAddress() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => addressesApi.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["addresses"] });
    },
  });
}

export function useSetDefaultAddress() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => addressesApi.setDefault(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["addresses"] });
    },
  });
}

export function useCreateReview() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: any) => reviewsApi.create(data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ["product", variables.productId] });
    },
  });
}

export function useAddToRecentlyViewed() {
  return useMutation({
    mutationFn: ({ productId, sessionId }: { productId: string; sessionId?: string }) =>
      reviewsApi.addToRecentlyViewed(productId, sessionId),
  });
}

export function useRecentlyViewed(sessionId?: string) {
  return useQuery({
    queryKey: ["recently-viewed", sessionId],
    queryFn: () => reviewsApi.getRecentlyViewed(sessionId),
  });
}

export function useRecommendations(productIds: string[]) {
  return useQuery({
    queryKey: ["recommendations", productIds],
    queryFn: () => reviewsApi.getRecommendations(productIds),
    enabled: productIds.length > 0,
  });
}

export function useSizeRecommendation(productId: string, height?: number, weight?: number) {
  return useQuery({
    queryKey: ["size-recommendation", productId, height, weight],
    queryFn: () => reviewsApi.getSizeRecommendation(productId, height, weight),
    enabled: !!productId,
  });
}

export function useMarkNotificationAsRead() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => notificationsApi.markAsRead(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["notifications"] });
    },
  });
}

export function useMarkAllNotificationsAsRead() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: () => notificationsApi.markAllAsRead(),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["notifications"] });
    },
  });
}

export function useAdminStats() {
  return useQuery({
    queryKey: ["admin", "stats"],
    queryFn: () => adminApi.getStats(),
  });
}

export function useAdminOrders(filters?: { status?: string; paymentStatus?: string }) {
  return useQuery({
    queryKey: ["admin", "orders", filters],
    queryFn: () => adminApi.getOrders(filters),
  });
}

export function useAdminCustomers() {
  return useQuery({
    queryKey: ["admin", "customers"],
    queryFn: () => adminApi.getCustomers(),
  });
}

export function useUploadSignature() {
  return useQuery({
    queryKey: ["upload", "signature"],
    queryFn: () => uploadApi.getSignature(),
  });
}

export function useUploadImage() {
  return useMutation({
    mutationFn: ({ url, folder }: { url: string; folder?: string }) =>
      uploadApi.upload(url, folder),
  });
}

export function useSubscribeNewsletter() {
  return useMutation({
    mutationFn: (email: string) => ordersApi.subscribeNewsletter(email),
  });
}

export function useTrackAbandonedCart() {
  return useMutation({
    mutationFn: ({ items, total, email, sessionId }: { items: any[]; total: number; email?: string; sessionId?: string }) =>
      ordersApi.trackAbandonedCart(items, total, email, sessionId),
  });
}

export function useCreateReturn() {
  return useMutation({
    mutationFn: ({ orderId, reason, type }: { orderId: string; reason: string; type?: string }) =>
      ordersApi.createReturn(orderId, reason, type),
  });
}