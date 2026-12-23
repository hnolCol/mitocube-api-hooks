import { useQuery, useMutation } from "@tanstack/react-query";

export function createModifyNotificationEmailsAPI(client) {

    /**
     * @description Fetches all notification email addresses with their event subscriptions.
     * @returns {Object[]} - The notification email addresses (tag, email, events).
     */
    async function getNotificationEmails_API() {
        const res = await client.get(`/notifications/emails`)
        return res.data
    }

    const useGetNotificationEmails = (useQueryOptions = {}) => {
        return useQuery({
            queryKey: ["getNotificationEmails"],
            queryFn: () => getNotificationEmails_API(),
            placeholderData: prev => prev,
            ...useQueryOptions
        })
    }

    /**
     * @description Fetches the fixed set of notification events with their labels.
     * @returns {Object[]} - The notification events (event, label).
     */
    async function getNotificationEvents_API() {
        const res = await client.get(`/notifications/events`)
        return res.data
    }

    const useGetNotificationEvents = (useQueryOptions = {}) => {
        return useQuery({
            queryKey: ["getNotificationEvents"],
            queryFn: () => getNotificationEvents_API(),
            staleTime: 20000000,
            placeholderData: prev => prev,
            ...useQueryOptions
        })
    }

    /**
     * @description Fetches the configurable subject and body text of every notification event.
     * @returns {Object[]} - The notification event texts (event, subject, body).
     */
    async function getNotificationEventTexts_API() {
        const res = await client.get(`/notifications/events/text`)
        return res.data
    }

    const useGetNotificationEventTexts = (useQueryOptions = {}) => {
        return useQuery({
            queryKey: ["getNotificationEventTexts"],
            queryFn: () => getNotificationEventTexts_API(),
            placeholderData: prev => prev,
            ...useQueryOptions
        })
    }

    /**
     * @description Adds a new notification email address.
     * @returns {Object} - The created notification email (tag, email, events).
     */
    async function postNotificationEmail_API({ email, events }) {
        const res = await client.post(`/notifications/emails`, { email, events })
        return res.data
    }

    const usePostNotificationEmail = (useMutationOptions = {}) => {
        return useMutation({
            mutationFn: (APIParams) => postNotificationEmail_API({ ...APIParams }),
            ...useMutationOptions
        })
    }

    /**
     * @description Replaces the event subscriptions of a notification email address.
     * @returns {Object} - The updated notification email (tag, email, events).
     */
    async function editNotificationEmailEvents_API({ tag, events }) {
        const res = await client.put(`/notifications/emails/${tag}`, events)
        return res.data
    }

    const useEditNotificationEmailEvents = (useMutationOptions = {}) => {
        return useMutation({
            mutationFn: (APIParams) => editNotificationEmailEvents_API({ ...APIParams }),
            ...useMutationOptions
        })
    }

    /**
     * @description Deletes a notification email address.
     * @returns {Boolean} - If the deletion was successful.
     */
    async function deleteNotificationEmail_API({ tag }) {
        const res = await client.delete(`/notifications/emails/${tag}`)
        return res.data
    }

    const useDeleteNotificationEmail = (useMutationOptions = {}) => {
        return useMutation({
            mutationFn: (APIParams) => deleteNotificationEmail_API({ ...APIParams }),
            ...useMutationOptions
        })
    }

    /**
     * @description Updates the subject and body text of a single notification event.
     * @returns {Object} - The updated event text (event, subject, body).
     */
    async function editNotificationEventText_API({ event, subject, body }) {
        const res = await client.put(`/notifications/events/${event}/text`, { subject, body })
        return res.data
    }

    const useEditNotificationEventText = (useMutationOptions = {}) => {
        return useMutation({
            mutationFn: (APIParams) => editNotificationEventText_API({ ...APIParams }),
            ...useMutationOptions
        })
    }

    return {
        useGetNotificationEmails,
        useGetNotificationEvents,
        useGetNotificationEventTexts,
        usePostNotificationEmail,
        useEditNotificationEmailEvents,
        useDeleteNotificationEmail,
        useEditNotificationEventText
    }

}
