import { renderHook, waitFor } from "@testing-library/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { createSubmissionQueryAPI } from "../hooks/submissions/query";

const createWrapper = () => {
    const queryClient = new QueryClient({
        defaultOptions: { queries: { retry: false } }
    });
    return ({ children }) => (
        <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
    );
};

const createMockClient = (handler) => {
    return {
        get: jest.fn(async (url, config) => ({ data: handler(url, config?.params) }))
    };
};

test("useGetSubmissionByQuery forwards sort_by_samples to /submissions/q", async () => {
    const client = createMockClient(() => ["sub_1", "sub_2"]);
    const { useGetSubmissionByQuery } = createSubmissionQueryAPI(client);
    const { result } = renderHook(
        () => useGetSubmissionByQuery({ sort_by_samples: true, limit: 30 }),
        { wrapper: createWrapper() }
    );
    await waitFor(() => expect(result.current.isSuccess).toBe(true));
    expect(client.get).toHaveBeenCalledWith("/submissions/q", {
        params: expect.objectContaining({ sort_by_samples: true })
    });
    expect(result.current.data).toEqual(["sub_1", "sub_2"]);
});
