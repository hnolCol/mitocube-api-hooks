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

    /**
     * @description Returns the processing state transitions of all samples of a submission,
     * e.g. to analyze in which state the samples arrived at the facility and how long
     * they remained in each state. The first transition of a sample (arrival) has
     * from_state_tag = null, the current state has to_state_tag = null.
     * @param {Object} props
     * @param {String} props.tag The submission tag.
     * @returns {Array} Transitions with sample_tag, from_state_tag, to_state_tag, started_at, ended_at, duration_days.
     */
    async function getSubmissionProcessingStateTransitions_API({ tag }) {
        const res = await client.get(`/samples/submissions/${tag}/processing_state_transitions`)
        return res.data
    }

    const useGetSubmissionProcessingStateTransitions = (APIParams = { tag }, useQueryOptions = { staleTime: 60000 }) => {
        return useQuery({
            queryKey: ["getSubmissionProcessingStateTransitions", APIParams.tag],
            queryFn: () => getSubmissionProcessingStateTransitions_API({ ...APIParams }),
            ...useQueryOptions
        })
    }

    /**
     * @description Returns the sample processing state heartbeat data (curator only):
     * the full processing state history of every sample, the total number of samples and
     * the cumulative number of samples per day in each processing state.
     * @param {Object} props
     * @param {Number} props.days The number of days to show, ending today (default 180).
     */
    async function getSampleProcessingStateHeartbeat_API({ days = 180 }) {
        const res = await client.get('/samples/processing_state_heartbeat', { params: { days } })
        return res.data
    }

    const useGetSampleProcessingStateHeartbeat = (APIParams = { days: 180 }, useQueryOptions = { staleTime: 0 }) => {
        return useQuery({
            queryKey: ["getSampleProcessingStateHeartbeat", APIParams.days],
            queryFn: () => getSampleProcessingStateHeartbeat_API({ ...APIParams }),
            ...useQueryOptions
        })
    }

    /**
     * @description Returns the aggregated processing state flows of all samples
     * (curator only), for the facility-wide processing flow diagram: for every state
     * transition the number of samples and the time they remained in the source state
     * (median, min, max in days). Links starting from null are the arrival of the
     * samples at the facility.
     */
    async function getSampleProcessingFlows_API() {
        const res = await client.get('/samples/processing_state_flows')
        return res.data
    }

    const useGetSampleProcessingFlows = (APIParams = {}, useQueryOptions = { staleTime: 0 }) => {
        return useQuery({
            queryKey: ["getSampleProcessingFlows"],
            queryFn: () => getSampleProcessingFlows_API({ ...APIParams }),
            ...useQueryOptions
        })
    }

    return {
        useGetSampleProcessingStates,
        useGetSampleProcessingState,
        useGetSampleProcessingStateHistory,
        useSetSampleProcessingState,
        useGetSubmissionSampleProcessingStates,
        useGetSubmissionProcessingStateCounts,
        useGetSubmissionProcessingStateTransitions,
        useGetSampleProcessingStateHeartbeat,
        useGetSampleProcessingFlows
    };

}
