import { act, renderHook, waitFor } from "@testing-library/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { createQueryAnnotationsAPI } from "../hooks/annotations/annotations_query";

const createWrapper = () => {
    const queryClient = new QueryClient({
        defaultOptions: { queries: { retry: false } }
    });
    return ({ children }) => (
        <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
    );
};

const createMockClient = (handler) => {
    const post = jest.fn(async (url, body) => ({ data: handler(url, body) }));
    return { get: jest.fn(), post };
};

test("usePostAnnotationEnrichment posts the enrichment request body with the universe scope params", async () => {
    const records = [{ annotation_tag: "ann_1", p_value: 0.01, fdr: 0.02 }];
    const client = createMockClient(() => records);
    const { usePostAnnotationEnrichment } = createQueryAnnotationsAPI(client);

    const { result } = renderHook(
        () => usePostAnnotationEnrichment({
            target_proteins: ["P1", "P2", "P3"],
            submission_tags: ["subA", "subB"],
            proteome_tag: undefined,
            group_tag: "group_1",
            search_string: undefined,
            min_overlap: 2,
            limit: 50
        }),
        { wrapper: createWrapper() }
    );

    await waitFor(() => expect(result.current.isSuccess).toBe(true));
    expect(client.post).toHaveBeenCalledWith(
        "/annotations/analysis/enrichment",
        { target_proteins: ["P1", "P2", "P3"], submission_tags: ["subA", "subB"], proteome_tag: undefined, group_tag: "group_1", search_string: undefined, min_overlap: 2, limit: 50 }
    );
    expect(result.current.data).toEqual(records);
});

test("usePostAnnotationEnrichment supports the proteome universe scope and long target lists", async () => {
    const client = createMockClient(() => []);
    const { usePostAnnotationEnrichment } = createQueryAnnotationsAPI(client);
    const longTarget = Array.from({ length: 2000 }, (_, i) => `P${i}`);

    const { result } = renderHook(
        () => usePostAnnotationEnrichment({ target_proteins: longTarget, proteome_tag: "UP000005640" }),
        { wrapper: createWrapper() }
    );

    await waitFor(() => expect(result.current.isSuccess).toBe(true));
    expect(client.post).toHaveBeenCalledWith(
        "/annotations/analysis/enrichment",
        { target_proteins: longTarget, submission_tags: undefined, proteome_tag: "UP000005640", group_tag: undefined, search_string: undefined, min_overlap: undefined, limit: undefined }
    );
    expect(client.get).not.toHaveBeenCalled();
});

test("usePostAnnotationShift posts the protein values payload to the shift endpoint", async () => {
    const records = [{ annotation_tag: "ann_1", direction: "up", p_value: 0.01, fdr: 0.02 }];
    const client = { get: jest.fn(), post: jest.fn(async (url, body) => ({ data: records })) };
    const { usePostAnnotationShift } = createQueryAnnotationsAPI(client);

    const { result } = renderHook(() => usePostAnnotationShift(), { wrapper: createWrapper() });
    await act(async () => {
        result.current.mutate({
            protein_values: { P1: 1.5, P2: -0.5 },
            submission_tags: ["subA", "subB"],
            proteome_tag: undefined,
            group_tag: undefined,
            search_string: undefined,
            min_size: 3,
            limit: 100
        });
    });

    await waitFor(() => expect(result.current.isSuccess).toBe(true));
    expect(client.post).toHaveBeenCalledWith("/annotations/analysis/shift", {
        protein_values: { P1: 1.5, P2: -0.5 },
        submission_tags: ["subA", "subB"],
        proteome_tag: undefined,
        group_tag: undefined,
        search_string: undefined,
        min_size: 3,
        limit: 100
    });
    expect(result.current.data).toEqual(records);
});
