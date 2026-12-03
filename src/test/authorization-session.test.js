import { renderHook, waitFor } from "@testing-library/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { createAuthenticationTokenAPI } from "../hooks/authorization/token";

const createWrapper = () => {
    const queryClient = new QueryClient({
        defaultOptions: { queries: { retry: false }, mutations: { retry: false } }
    });
    return ({ children }) => (
        <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
    );
};

test("useRefreshSession posts to /auth/token/refresh", async () => {
    const client = { post: jest.fn(async () => ({ data: { success: true, tag: "abc" } })) };
    const { useRefreshSession } = createAuthenticationTokenAPI(client);

    const { result } = renderHook(() => useRefreshSession(), { wrapper: createWrapper() });
    result.current.mutate();

    await waitFor(() => expect(result.current.isSuccess).toBe(true));
    expect(client.post).toHaveBeenCalledWith("/auth/token/refresh");
    expect(result.current.data).toEqual({ success: true, tag: "abc" });
});

test("useLogoutSession posts to /auth/token/logout", async () => {
    const client = { post: jest.fn(async () => ({ data: { success: true } })) };
    const { useLogoutSession } = createAuthenticationTokenAPI(client);

    const { result } = renderHook(() => useLogoutSession(), { wrapper: createWrapper() });
    result.current.mutate();

    await waitFor(() => expect(result.current.isSuccess).toBe(true));
    expect(client.post).toHaveBeenCalledWith("/auth/token/logout");
});
