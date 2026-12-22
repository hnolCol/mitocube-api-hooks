import { renderHook, waitFor, act } from "@testing-library/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { createModifyModificationsAPI } from "../hooks/modifications/modify";
import { createQueryModificationsAPI } from "../hooks/modifications/query";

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
    const post = jest.fn(async (url, body) => ({ data: true }));
    const patch = jest.fn(async (url, body) => ({ data: true }));
    const delete_ = jest.fn(async (url) => ({ data: true }));
    return { get, post, patch, delete: delete_ };
};

test("useGetModifications calls the collection endpoint with the filters", async () => {
    const client = createMockClient();
    const { useGetModifications } = createQueryModificationsAPI(client);
    const { result } = renderHook(() => useGetModifications({ attribute_tag: "att_peptide_modification", include_hidden: true }), { wrapper: createWrapper() });
    await waitFor(() => expect(result.current.isSuccess).toBe(true));
    expect(client.get).toHaveBeenCalledWith("/modifications", {
        params: { attribute_tag: "att_peptide_modification", include_hidden: true, limit: undefined }
    });
});

test("usePostModification posts the modification props to /modifications", async () => {
    const client = createMockClient();
    const { usePostModification } = createModifyModificationsAPI(client);
    const { result } = renderHook(() => usePostModification(), { wrapper: createWrapper() });
    await act(async () => {
        result.current.mutate({
            attribute_tag: "att_peptide_modification",
            value: "phospho",
            text: "Phospho",
            unimod_id: 21,
            prefix: "p",
            mass_shift: 79.966331,
            amino_acids: ["S", "T", "Y"]
        });
    });
    await waitFor(() => expect(result.current.isSuccess).toBe(true));
    expect(client.post).toHaveBeenCalledWith("/modifications", {
        attribute_tag: "att_peptide_modification",
        value: "phospho",
        text: "Phospho",
        description: undefined,
        priority: undefined,
        unimod_id: 21,
        prefix: "p",
        mass_shift: 79.966331,
        amino_acids: ["S", "T", "Y"],
        hidden: undefined
    });
});

test("useEditModification patches the modification by its tag", async () => {
    const client = createMockClient();
    const { useEditModification } = createModifyModificationsAPI(client);
    const { result } = renderHook(() => useEditModification(), { wrapper: createWrapper() });
    const modification = {
        attribute_tag: "att_peptide_modification",
        value: "phospho",
        text: "Phospho",
        unimod_id: 21,
        prefix: "p",
        mass_shift: 79.966331,
        amino_acids: ["S", "T", "Y"],
        hidden: false
    };
    await act(async () => {
        result.current.mutate({ tag: "att_peptide_modification:phospho", modification });
    });
    await waitFor(() => expect(result.current.isSuccess).toBe(true));
    expect(client.patch).toHaveBeenCalledWith("/modifications/att_peptide_modification:phospho", modification);
});

test("useDeleteModification deletes the modification by its tag", async () => {
    const client = createMockClient();
    const { useDeleteModification } = createModifyModificationsAPI(client);
    const { result } = renderHook(() => useDeleteModification(), { wrapper: createWrapper() });
    await act(async () => {
        result.current.mutate({ tag: "att_peptide_modification:phospho" });
    });
    await waitFor(() => expect(result.current.isSuccess).toBe(true));
    expect(client.delete).toHaveBeenCalledWith("/modifications/att_peptide_modification:phospho");
});
