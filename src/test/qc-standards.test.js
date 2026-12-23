import { renderHook, waitFor, act } from "@testing-library/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { createQCStandardsAPI } from "../hooks/performance/runs";

const createWrapper = () => {
    const queryClient = new QueryClient({
        defaultOptions: { queries: { retry: false } }
    });
    return ({ children }) => (
        <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
    );
};

const createMockClient = () => {
    const get = jest.fn(async (url, config) => ({ data: [] }));
    const post = jest.fn(async (url, body) => ({ data: "hashed-tag" }));
    const put = jest.fn(async (url, body) => ({ data: true }));
    const delete_ = jest.fn(async (url) => ({ data: true }));
    return { get, post, put, delete: delete_ };
};

test("useGetQCStandards calls the collection endpoint with the vendor filter", async () => {
    const client = createMockClient();
    const { useGetQCStandards } = createQCStandardsAPI(client);
    const { result } = renderHook(() => useGetQCStandards({ vendor: "Thermo" }), { wrapper: createWrapper() });
    await waitFor(() => expect(result.current.isSuccess).toBe(true));
    expect(client.get).toHaveBeenCalledWith("/standards", { params: { vendor: "Thermo" } });
});

test("useGetQCStandardByTag calls the tag endpoint", async () => {
    const client = createMockClient();
    const { useGetQCStandardByTag } = createQCStandardsAPI(client);
    const { result } = renderHook(() => useGetQCStandardByTag({ tag: "std-1" }), { wrapper: createWrapper() });
    await waitFor(() => expect(result.current.isSuccess).toBe(true));
    expect(client.get).toHaveBeenCalledWith("/standards/std-1");
});

test("usePostQCStandard posts name/vendor/description/prefix and returns the calculated tag", async () => {
    const client = createMockClient();
    const { usePostQCStandard } = createQCStandardsAPI(client);
    const { result } = renderHook(() => usePostQCStandard(), { wrapper: createWrapper() });
    await act(async () => {
        result.current.mutate({ name: "HeLa digest", vendor: "Thermo", description: "d", prefix: "Digest-QC" });
    });
    await waitFor(() => expect(result.current.isSuccess).toBe(true));
    expect(client.post).toHaveBeenCalledWith("/standards/insert", {
        name: "HeLa digest",
        vendor: "Thermo",
        description: "d",
        prefix: "Digest-QC"
    });
    expect(result.current.data).toBe("hashed-tag");
});

test("usePutQCStandard puts the mutable metadata to the tag endpoint", async () => {
    const client = createMockClient();
    const { usePutQCStandard } = createQCStandardsAPI(client);
    const { result } = renderHook(() => usePutQCStandard(), { wrapper: createWrapper() });
    await act(async () => {
        result.current.mutate({ tag: "std-1", description: "new", prefix: "MS-QC" });
    });
    await waitFor(() => expect(result.current.isSuccess).toBe(true));
    expect(client.put).toHaveBeenCalledWith("/standards/std-1", { description: "new", prefix: "MS-QC" });
});

test("usePutQCStandardConditionApplications puts the tag array as body", async () => {
    const client = createMockClient();
    const { usePutQCStandardConditionApplications } = createQCStandardsAPI(client);
    const { result } = renderHook(() => usePutQCStandardConditionApplications(), { wrapper: createWrapper() });
    await act(async () => {
        result.current.mutate({ tag: "std-1", condition_application_tags: ["ca-1", "ca-2"] });
    });
    await waitFor(() => expect(result.current.isSuccess).toBe(true));
    expect(client.put).toHaveBeenCalledWith("/standards/std-1/condition_applications", ["ca-1", "ca-2"]);
});

test("usePutQCStandardConditionApplications supports clearing all links with an empty array", async () => {
    const client = createMockClient();
    const { usePutQCStandardConditionApplications } = createQCStandardsAPI(client);
    const { result } = renderHook(() => usePutQCStandardConditionApplications(), { wrapper: createWrapper() });
    await act(async () => {
        result.current.mutate({ tag: "std-1", condition_application_tags: [] });
    });
    await waitFor(() => expect(result.current.isSuccess).toBe(true));
    expect(client.put).toHaveBeenCalledWith("/standards/std-1/condition_applications", []);
});

test("useDeleteQCStandard deletes the tag endpoint", async () => {
    const client = createMockClient();
    const { useDeleteQCStandard } = createQCStandardsAPI(client);
    const { result } = renderHook(() => useDeleteQCStandard(), { wrapper: createWrapper() });
    await act(async () => {
        result.current.mutate({ tag: "std-1" });
    });
    await waitFor(() => expect(result.current.isSuccess).toBe(true));
    expect(client.delete).toHaveBeenCalledWith("/standards/std-1");
});

test("createQCStandardsAPI no longer exposes the removed types hook", () => {
    const client = createMockClient();
    const api = createQCStandardsAPI(client);
    expect(api.useGetQCStandardTypes).toBeUndefined();
    expect(Object.keys(api).sort()).toEqual([
        "useDeleteQCStandard",
        "useGetQCStandardByTag",
        "useGetQCStandards",
        "usePostQCStandard",
        "usePutQCStandard",
        "usePutQCStandardConditionApplications"
    ]);
});
