import { useQuery } from "@tanstack/react-query"

/**
 * Modification entity read hooks.
 */
export function createQueryModificationsAPI(client) {

    /**
     * @description Lists the modifications. Endpoint: GET '/api/modifications'
     * @param {Object} props
     * @param {String} [props.attribute_tag] - Filter by the attribute the modification is a trait of.
     * @param {Boolean} [props.include_hidden=true] - Include hidden modification traits.
     * @param {Number} [props.limit] - Limit the number of returned modifications.
     * @returns {Object[]} The modifications (tag, attribute_tag, value, text, description, priority, unimod_id, prefix, mass_shift, amino_acids, hidden).
     */
    async function getModifications_API({ attribute_tag, include_hidden, limit }) {
        const res = await client.get(`/modifications`, {
            params: { attribute_tag, include_hidden, limit }
        })
        return res.data
    }

    const useGetModifications = (APIParams = { attribute_tag, include_hidden, limit }, useQueryOptions = {}) => {
        return useQuery({
            queryKey: ["getModifications", APIParams.attribute_tag, APIParams.include_hidden, APIParams.limit],
            queryFn: () => getModifications_API({ ...APIParams }),
            ...useQueryOptions
        })
    }

    /**
     * @description Retrieves a modification by its tag. Endpoint: GET '/api/modifications/{trait_tag}'
     * @param {Object} props
     * @param {String} props.tag - The modification trait tag.
     * @returns {Object} The modification.
     */
    async function getModification_API({ tag }) {
        const res = await client.get(`/modifications/${tag}`)
        return res.data
    }

    const useGetModification = (APIParams = { tag }, useQueryOptions = {}) => {
        return useQuery({
            queryKey: ["getModification", APIParams.tag],
            queryFn: () => getModification_API({ ...APIParams }),
            ...useQueryOptions
        })
    }

    /**
     * @description Searches modifications by a query string. Endpoint: GET '/api/modifications/q'
     * @param {Object} props
     * @param {String} props.search_string - The search string matched against the modification search string.
     * @param {String} [props.attribute_tag] - Filter by the attribute tag.
     * @param {Number} [props.limit=50] - Limit the number of returned tags.
     * @returns {String[]} The matching modification tags
     */
    async function queryModifications_API({ search_string, attribute_tag, limit }) {
        const res = await client.get(`/modifications/q`, {
            params: { search_string, attribute_tag, limit }
        })
        return res.data
    }

    const useQueryModifications = (APIParams = { search_string, attribute_tag, limit }, useQueryOptions = {}) => {
        return useQuery({
            queryKey: ["queryModifications", APIParams.search_string, APIParams.attribute_tag, APIParams.limit],
            queryFn: () => queryModifications_API({ ...APIParams }),
            ...useQueryOptions
        })
    }

    /**
     * @description Counts the modifications. Endpoint: GET '/api/modifications/count'
     * @param {Object} props
     * @param {String} [props.attribute_tag] - Filter by the attribute tag.
     * @returns {Number} The number of modifications
     */
    async function getModificationCount_API({ attribute_tag }) {
        const res = await client.get(`/modifications/count`, {
            params: { attribute_tag }
        })
        return res.data
    }

    const useGetModificationCount = (APIParams = { attribute_tag }, useQueryOptions = {}) => {
        return useQuery({
            queryKey: ["getModificationCount", APIParams.attribute_tag],
            queryFn: () => getModificationCount_API({ ...APIParams }),
            ...useQueryOptions
        })
    }

    return {
        useGetModifications,
        useGetModification,
        useQueryModifications,
        useGetModificationCount
    }

}
