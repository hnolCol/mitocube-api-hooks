import { useQuery, useMutation } from "@tanstack/react-query"


/**
 * @typedef SampleProcessingStates
 * @description The available sample processing states with their tags and colors,
 * keyed by the state name (e.g. LYSED).
 * @type {Object}
 * @property {Number} tag - The state tag (e.g. 20).
 * @property {String} color - The color associated with the state.
 */

export function createSampleProcessingStatesAPI(client) {

    /**
     * @description Returns the available sample processing states with their colors.
     * @returns {SampleProcessingStates}
     */
    async function getSampleProcessingStates_API() {
        const res = await client.get('/samples/processing_states')
        return res.data
    }

    const useGetSampleProcessingStates = (APIParams = {}, useQueryOptions = { staleTime: Infinity }) => {
        return useQuery({
            queryKey: ["sampleProcessingStates"],
            queryFn: () => getSampleProcessingStates_API({ ...APIParams }),
            ...useQueryOptions
        })
    }

    /**
     * @description Returns the current processing state tag of a sample.
     * @param {Object} props
     * @param {String} props.tag The sample tag.
     * @returns {Number} The processing state tag of the sample.
     */
    async function getSampleProcessingState_API({ tag }) {
        const res = await client.get(`/samples/${tag}/processing_state`)
        return res.data
    }

    const useGetSampleProcessingState = (APIParams = { tag }, useQueryOptions = { staleTime: 60000 }) => {
        return useQuery({
            queryKey: ["getSampleProcessingState", APIParams.tag],
            queryFn: () => getSampleProcessingState_API({ ...APIParams }),
            ...useQueryOptions
        })
    }

    /**
     * @description Returns the complete processing state history of a sample.
     * @param {Object} props
     * @param {String} props.tag The sample tag.
     * @returns {Array} State changes with state_tag, state_text, created_at, user_tag.
     */
    async function getSampleProcessingStateHistory_API({ tag }) {
        const res = await client.get(`/samples/${tag}/processing_state/history`)
        return res.data
    }

    const useGetSampleProcessingStateHistory = (APIParams = { tag }, useQueryOptions = { staleTime: 60000 }) => {
        return useQuery({
            queryKey: ["getSampleProcessingStateHistory", APIParams.tag],
            queryFn: () => getSampleProcessingStateHistory_API({ ...APIParams }),
            ...useQueryOptions
        })
    }

    /**
     * @description Bulk sets the processing state of a list of samples (curator only).
     * Any state can be set at any time (including setting a sample back for a re-digest).
     * @param {Object} props
     * @param {String[]} props.sample_tags The tags of the samples to update.
     * @param {Number} props.state The new processing state tag.
     * @returns {String[]} The tags of the samples that were updated.
     */
    async function setSampleProcessingState_API({ sample_tags, state }) {
        const res = await client.patch('/samples/processing_state', { sample_tags, state })
        return res.data
    }

    const useSetSampleProcessingState = (useMutationOptions = {}) => {
        return useMutation({
            mutationFn: (APIParams) => setSampleProcessingState_API({ ...APIParams }),
            ...useMutationOptions
        })
    }

    /**
     * @description Returns the current processing state of each sample of a submission.
     * @param {Object} props
     * @param {String} props.tag The submission tag.
     * @returns {Array} List of {sample_tag, state_tag} (state_tag is null if not set).
     */
    async function getSubmissionSampleProcessingStates_API({ tag }) {
        const res = await client.get(`/samples/submissions/${tag}/processing_states`)
        return res.data
    }

    const useGetSubmissionSampleProcessingStates = (APIParams = { tag }, useQueryOptions = { staleTime: 60000 }) => {
        return useQuery({
            queryKey: ["getSubmissionSampleProcessingStates", APIParams.tag],
            queryFn: () => getSubmissionSampleProcessingStates_API({ ...APIParams }),
            ...useQueryOptions
        })
    }

    /**
     * @description Returns the number of samples of a submission per current processing state.
     * @param {Object} props
     * @param {String} props.tag The submission tag.
     * @returns {Object} Map of state tag to sample count.
     */
    async function getSubmissionProcessingStateCounts_API({ tag }) {
        const res = await client.get(`/samples/submissions/${tag}/processing_state_counts`)
        return res.data
    }

    const useGetSubmissionProcessingStateCounts = (APIParams = { tag }, useQueryOptions = { staleTime: 60000 }) => {
        return useQuery({
            queryKey: ["getSubmissionProcessingStateCounts", APIParams.tag],
            queryFn: () => getSubmissionProcessingStateCounts_API({ ...APIParams }),
            ...useQueryOptions
        })
    }

    return {
        useGetSampleProcessingStates,
        useGetSampleProcessingState,
        useGetSampleProcessingStateHistory,
        useSetSampleProcessingState,
        useGetSubmissionSampleProcessingStates,
        useGetSubmissionProcessingStateCounts
    };

}
