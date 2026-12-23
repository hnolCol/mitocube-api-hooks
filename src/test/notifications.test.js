import { renderHook, waitFor, act } from "@testing-library/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { createModifyNotificationEmailsAPI } from "../hooks/notifications/notifications";

const createWrapper = () => {
    const queryClient = new QueryClient({
        defaultOptions: { queries: { retry: false } }
    });
    return ({ children }) => (
        <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
    );
};

const createMockClient = () => {
    const get = jest.fn(async (url) => ({ data: [] }));
    const post = jest.fn(async (url, body) => ({ data: { tag: "notif_123", email: body.email, events: body.events } }));
    const put = jest.fn(async (url, body) => ({ data: { tag: "notif_123", events: body } }));
    const delete_ = jest.fn(async (url) => ({ data: true }));
    return { get, post, put, delete: delete_ };
};

test("useGetNotificationEmails calls the emails endpoint", async () => {
    const client = createMockClient();
    const { useGetNotificationEmails } = createModifyNotificationEmailsAPI(client);
    const { result } = renderHook(() => useGetNotificationEmails(), { wrapper: createWrapper() });
    await waitFor(() => expect(result.current.isSuccess).toBe(true));
    expect(client.get).toHaveBeenCalledWith("/notifications/emails");
});

test("useGetNotificationEvents calls the events endpoint", async () => {
    const client = createMockClient();
    const { useGetNotificationEvents } = createModifyNotificationEmailsAPI(client);
    const { result } = renderHook(() => useGetNotificationEvents(), { wrapper: createWrapper() });
    await waitFor(() => expect(result.current.isSuccess).toBe(true));
    expect(client.get).toHaveBeenCalledWith("/notifications/events");
});

test("useGetNotificationEventTexts calls the event text endpoint", async () => {
    const client = createMockClient();
    const { useGetNotificationEventTexts } = createModifyNotificationEmailsAPI(client);
    const { result } = renderHook(() => useGetNotificationEventTexts(), { wrapper: createWrapper() });
    await waitFor(() => expect(result.current.isSuccess).toBe(true));
    expect(client.get).toHaveBeenCalledWith("/notifications/events/text");
});

test("usePostNotificationEmail posts email and events", async () => {
    const client = createMockClient();
    const { usePostNotificationEmail } = createModifyNotificationEmailsAPI(client);
    const { result } = renderHook(() => usePostNotificationEmail(), { wrapper: createWrapper() });
    await act(async () => {
        result.current.mutate({ email: "lab@example.com", events: ["submission_done"] });
    });
    await waitFor(() => expect(result.current.isSuccess).toBe(true));
    expect(client.post).toHaveBeenCalledWith("/notifications/emails", {
        email: "lab@example.com",
        events: ["submission_done"]
    });
});

test("useEditNotificationEmailEvents puts the new events", async () => {
    const client = createMockClient();
    const { useEditNotificationEmailEvents } = createModifyNotificationEmailsAPI(client);
    const { result } = renderHook(() => useEditNotificationEmailEvents(), { wrapper: createWrapper() });
    await act(async () => {
        result.current.mutate({ tag: "notif_123", events: ["submission_done", "submission_state_change"] });
    });
    await waitFor(() => expect(result.current.isSuccess).toBe(true));
    expect(client.put).toHaveBeenCalledWith("/notifications/emails/notif_123",
        ["submission_done", "submission_state_change"]);
});

test("useDeleteNotificationEmail deletes by its tag", async () => {
    const client = createMockClient();
    const { useDeleteNotificationEmail } = createModifyNotificationEmailsAPI(client);
    const { result } = renderHook(() => useDeleteNotificationEmail(), { wrapper: createWrapper() });
    await act(async () => {
        result.current.mutate({ tag: "notif_123" });
    });
    await waitFor(() => expect(result.current.isSuccess).toBe(true));
    expect(client.delete).toHaveBeenCalledWith("/notifications/emails/notif_123");
});

test("useEditNotificationEventText puts subject and body", async () => {
    const client = createMockClient();
    const { useEditNotificationEventText } = createModifyNotificationEmailsAPI(client);
    const { result } = renderHook(() => useEditNotificationEventText(), { wrapper: createWrapper() });
    await act(async () => {
        result.current.mutate({ event: "submission_done", subject: "New submission {tag}", body: "See {url}" });
    });
    await waitFor(() => expect(result.current.isSuccess).toBe(true));
    expect(client.put).toHaveBeenCalledWith("/notifications/events/submission_done/text", {
        subject: "New submission {tag}",
        body: "See {url}"
    });
});
