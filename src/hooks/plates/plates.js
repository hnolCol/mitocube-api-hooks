import { useQuery, useMutation } from "@tanstack/react-query"
import _ from "lodash"

export function createPlatesAPI(client) {

    /**
     * @description Returns all plates.
     */
    async function getPlates_API() {
        const res = await client.get(`/plates`)
        return res.data
    }
    const useGetPlates = (useQueryOptions = {}) => {
        return useQuery({
            queryKey: ["plates"],
            queryFn: () => getPlates_API(),
            ...useQueryOptions
        })
    }

    /**
     * @description Returns all plates on which the submission was measured (via any runlist).
     * @param {Object} props
     * @param {String} props.tag - The submission tag
     */
    async function getPlatesBySubmission_API({ tag }) {
        const res = await client.get(`/plates/by-submission/${tag}`)
        return res.data
    }
    const useGetPlatesBySubmission = (APIParams = {}, useQueryOptions = {}) => {
        return useQuery({
            queryKey: ["platesBySubmission", APIParams.tag],
            queryFn: () => getPlatesBySubmission_API({ ...APIParams }),
            enabled: !!APIParams.tag,
            ...useQueryOptions
        })
    }

    /**
     * @description Suggests the next free plate name for a format.
     * @param {Object} props
     * @param {Number} props.rows - Number of rows
     * @param {Number} props.columns - Number of columns
     */
    async function getNextPlateName_API({ rows, columns }) {
        const res = await client.get(`/plates/next-name`, { params: { rows, columns } })
        return res.data.name
    }
    const useGetNextPlateName = (APIParams = {}, useQueryOptions = {}) => {
        return useQuery({
            queryKey: ["plateNextName", APIParams.rows, APIParams.columns],
            queryFn: () => getNextPlateName_API({ ...APIParams }),
            enabled: !!APIParams.rows && !!APIParams.columns,
            ...useQueryOptions
        })
    }

    /**
     * @description Searches plates by filters (AND semantics), newest first. The free text search is
     * split into whitespace-separated tokens which must all match against the plate name, the plate
     * creator, the creators of the submissions measured on the plate, those submissions' tag/label/title
     * or the tags of the runlists using the plate. Curators only.
     * @param {Object} props
     * @param {String} [props.search] - Free text, tokenized by whitespace
     * @param {String} [props.user_tag] - Tag of the creator of the plates
     * @param {String} [props.submission_tag] - Tag of a submission measured on the plates
     * @param {String} [props.runlist_tag] - Tag of a runlist using the plates
     * @param {String[]} [props.trait_tags] - Trait tags (storage attribute group) the plates must have
     * @param {Number} [props.created_after] - Timestamp (ms), plates created at or after
     * @param {Number} [props.created_before] - Timestamp (ms), plates created at or before
     * @param {Number} [props.limit]
     * @param {Number} [props.offset]
     */
    async function searchPlates_API({ search, user_tag, submission_tag, runlist_tag, trait_tags, created_after, created_before, limit, offset }) {
        // trait_tags is sent as a semicolon-separated string (the app-wide convention for list
        // query params); the axios default bracket notation (trait_tags[]=a) is not parsed by FastAPI
        const trait_tags_param = _.isArray(trait_tags) ? _.join(trait_tags, ";") : trait_tags
        const res = await client.get(`/plates/q`, {
            params: { search, user_tag, submission_tag, runlist_tag, trait_tags: trait_tags_param, created_after, created_before, limit, offset }
        })
        return res.data
    }
    const useSearchPlates = (APIParams = {}, useQueryOptions = {}) => {
        return useQuery({
            queryKey: ["plateSearch", JSON.stringify(APIParams)],
            queryFn: () => searchPlates_API({ ...APIParams }),
            ...useQueryOptions
        })
    }

    /**
     * @description Returns the storage attributes with the traits that are used by at least one plate,
     * for the plate search filters. Curators only.
     */
    async function getPlateSearchOptions_API() {
        const res = await client.get(`/plates/search-options`)
        return res.data
    }
    const useGetPlateSearchOptions = (useQueryOptions = {}) => {
        return useQuery({
            queryKey: ["plateSearchOptions"],
            queryFn: () => getPlateSearchOptions_API(),
            ...useQueryOptions
        })
    }

    /**
     * @description Checks if a plate with the given name exists (case insensitive). Curators only.
     * @param {Object} props
     * @param {String} props.name - The plate name
     */
    async function getPlateNameExists_API({ name }) {
        const res = await client.get(`/plates/name-exists`, { params: { name } })
        return res.data
    }
    const useGetPlateNameExists = (APIParams = {}, useQueryOptions = {}) => {
        return useQuery({
            queryKey: ["plateNameExists", APIParams.name],
            queryFn: () => getPlateNameExists_API({ ...APIParams }),
            enabled: _.isString(APIParams.name) && APIParams.name.trim().length > 0,
            ...useQueryOptions
        })
    }

    /**
     * @description Creates a new plate.
     * @param {Object} props
     * @param {Object} props.plate - {name, trait_tags, location, description} - trait_tags maps the tags of the storage attribute group's attributes to the selected trait tags
     */
    async function postPlate_API({ plate }) {
        const res = await client.post(`/plates`, plate)
        return res.data
    }
    const usePostPlate = (useMutationOptions = {}) => {
        return useMutation({
            mutationFn: (APIParams) => postPlate_API({ ...APIParams }),
            ...useMutationOptions
        })
    }

    /**
     * @description Deletes a plate.
     * @param {Object} props
     * @param {String} props.tag - The plate tag
     */
    async function deletePlate_API({ tag }) {
        const res = await client.delete(`/plates/${tag}`)
        return res.data
    }
    const useDeletePlate = (useMutationOptions = {}) => {
        return useMutation({
            mutationFn: (APIParams) => deletePlate_API({ ...APIParams }),
            ...useMutationOptions
        })
    }

        /**
     * @description Returns the occupied wells of a plate.
     * @param {Object} props
     * @param {String} props.tag - The plate tag
     */
        async function getPlateOccupied_API({ tag }) {
            const res = await client.get(`/plates/${tag}/occupied`)
            return res.data
        }
        const useGetPlateOccupied = (APIParams = {}, useQueryOptions = {}) => {
            return useQuery({
                queryKey: ["plateOccupied", APIParams.tag],
                queryFn: () => getPlateOccupied_API({ ...APIParams }),
                enabled: !!APIParams.tag,
                ...useQueryOptions
            })
        }

        /**
     * @description Returns all runlists that have at least one run on the plate. Curators only.
     * @param {Object} props
     * @param {String} props.tag - The plate tag
     */
    async function getPlateRunlists_API({ tag }) {
        const res = await client.get(`/plates/${tag}/runlists`)
        return res.data
    }
    const useGetPlateRunlists = (APIParams = {}, useQueryOptions = {}) => {
        return useQuery({
            queryKey: ["plateRunlists", APIParams.tag],
            queryFn: () => getPlateRunlists_API({ ...APIParams }),
            enabled: !!APIParams.tag,
            ...useQueryOptions
        })
    }

    /**
     * @description Returns the distinct submissions measured on the plate via any runlist. Curators only.
     * @param {Object} props
     * @param {String} props.tag - The plate tag
     */
    async function getPlateSubmissions_API({ tag }) {
        const res = await client.get(`/plates/${tag}/submissions`)
        return res.data
    }
    const useGetPlateSubmissions = (APIParams = {}, useQueryOptions = {}) => {
        return useQuery({
            queryKey: ["plateSubmissions", APIParams.tag],
            queryFn: () => getPlateSubmissions_API({ ...APIParams }),
            enabled: !!APIParams.tag,
            ...useQueryOptions
        })
    }

    /**
     * @description Returns the full well grid of the plate with the well -> submission mapping and the submission legend. Curators only.
     * @param {Object} props
     * @param {String} props.tag - The plate tag
     */
    async function getPlateSubmissionsLayout_API({ tag }) {
        const res = await client.get(`/plates/${tag}/submissions-layout`)
        return res.data
    }
    const useGetPlateSubmissionsLayout = (APIParams = {}, useQueryOptions = {}) => {
        return useQuery({
            queryKey: ["plateSubmissionsLayout", APIParams.tag],
            queryFn: () => getPlateSubmissionsLayout_API({ ...APIParams }),
            enabled: !!APIParams.tag,
            ...useQueryOptions
        })
    }

    /**
     * @description Returns all attributes of the storage attribute group with their selectable traits (attributes: [{tag, text, parent_tag, is_format, mandatory, traits}]). An attribute that is also part of the mandatory attribute group is flagged with mandatory and offered as a required input.
     */
        async function getPlateOptions_API() {
            const res = await client.get(`/plates/options`)
            return res.data
        }
        const useGetPlateOptions = (useQueryOptions = {}) => {
            return useQuery({
                queryKey: ["plateOptions"],
                queryFn: () => getPlateOptions_API(),
                ...useQueryOptions
            })
        }

    return {
        useGetPlates,
        useGetPlatesBySubmission,
        useSearchPlates,
        useGetPlateSearchOptions,
        useGetPlateNameExists,
        useGetNextPlateName,
        usePostPlate,
        useDeletePlate,
        useGetPlateOccupied,
        useGetPlateRunlists,
        useGetPlateSubmissions,
        useGetPlateSubmissionsLayout,
        useGetPlateOptions
    };

}