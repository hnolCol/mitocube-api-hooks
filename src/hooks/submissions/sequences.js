import { useQuery, useMutation } from "@tanstack/react-query"


/**
 * @typedef SubmissionSequence
 * @description A sequence (e.g. a transgene without a UniProt entry) attached to a submission.
 * @type {Object}
 * @property {String} tag - The sequence tag (hash of the sequence).
 * @property {String|null} name - An optional name for the sequence.
 * @property {String} sequence - The amino acid sequence.
 * @property {Number} length - The length of the sequence.
 */

export function createSubmissionSequencesAPI(client) {

    /**
     * @description Returns all sequences attached to a submission.
     * @param {Object} props
     * @param {String} props.tag The submission tag
     * @returns {SubmissionSequence[]} The sequences of the submission.
     */
    async function getSubmissionSequences_API({ tag }) {
        const res = await client.get(`/submissions/${tag}/sequences`)
        return res.data
    }

    const useGetSubmissionSequences = (APIParams = { tag }, useQueryOptions = { staleTime: 60000 }) => {
        return useQuery({
            queryKey: ["getSubmissionSequences", APIParams.tag],
            queryFn: () => getSubmissionSequences_API({ ...APIParams }),
            ...useQueryOptions
        })
    }

    /**
     * @description Adds sequences (amino acids only) to a submission. The same sequence
     * is only stored once - the sequence tag is a hash of the sequence.
     * @param {Object} props
     * @param {String} props.tag The submission tag
     * @param {Array} props.sequences List of {name, sequence} objects.
     * @returns {String[]} The tags of the added sequences.
     */
    async function postSubmissionSequences_API({ tag, sequences }) {
        const res = await client.post(`/submissions/${tag}/sequences`, sequences)
        return res.data
    }

    const usePostSubmissionSequences = (useMutationOptions = {}) => {
        return useMutation({
            mutationFn: (APIParams) => postSubmissionSequences_API({ ...APIParams }),
            ...useMutationOptions
        })
    }

    /**
     * @description Updates the name of a sequence attached to a submission.
     * @param {Object} props
     * @param {String} props.tag The submission tag
     * @param {String} props.sequence_tag The sequence tag
     * @param {String} props.name The new name of the sequence.
     */
    async function patchSubmissionSequenceName_API({ tag, sequence_tag, name }) {
        const res = await client.patch(`/submissions/${tag}/sequences/${sequence_tag}`, null, { params: { name } })
        return res.data
    }

    const usePatchSubmissionSequenceName = (useMutationOptions = {}) => {
        return useMutation({
            mutationFn: (APIParams) => patchSubmissionSequenceName_API({ ...APIParams }),
            ...useMutationOptions
        })
    }

    /**
     * @description Removes a sequence from a submission.
     * @param {Object} props
     * @param {String} props.tag The submission tag
     * @param {String} props.sequence_tag The sequence tag
     */
    async function deleteSubmissionSequence_API({ tag, sequence_tag }) {
        const res = await client.delete(`/submissions/${tag}/sequences/${sequence_tag}`)
        return res.data
    }

    const useDeleteSubmissionSequence = (useMutationOptions = {}) => {
        return useMutation({
            mutationFn: (APIParams) => deleteSubmissionSequence_API({ ...APIParams }),
            ...useMutationOptions
        })
    }

    return {
        useGetSubmissionSequences,
        usePostSubmissionSequences,
        usePatchSubmissionSequenceName,
        useDeleteSubmissionSequence
    };

}
