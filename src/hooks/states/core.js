
import { useQuery, useMutation } from "@tanstack/react-query"


export function createStateAPI(client) {

    /**
     * @description Retrieves the name that is associated with the given state (Number). Endpoint: `/api/states/${state}/name`
     * @returns {String} - The name associated with the state in hex code.  
     */
    async function getStateName_API({tag}) {
    const res = await client.get(`/states/${tag}/name`)
    return res.data 
    }

    const useGetStateName = (APIParams = {tag}, useQueryOptions = {staleTime : Infinity}) => {
    return useQuery({
        queryKey: ["getStateName", APIParams.tag],
        queryFn: () => getStateName_API({...APIParams}),
        ...useQueryOptions
    })
    }

    /**
     * @description Retrieves the color that is associated with the given state. Endpoint: `/api/states/${state}/color`
     * @returns {String} - The color associated with the state in hex code.  
     */
    async function getStateColor_API({tag}) {
    const res = await client.get(`/states/${tag}/color`)
    return res.data 
    }

    const useGetStateColor = (APIParams = {tag}, useQueryOptions = {staleTime : Infinity}) => {
    return useQuery({
        queryKey: ["getStateColor", APIParams.tag],
        queryFn: () => getStateColor_API({...APIParams}),
        ...useQueryOptions
    })
    }

  /**
   * @description Retrieves the name that is associated with the given sample processing state (Number). Endpoint: `/api/states/samples/${state}/name`
   * @returns {String} - The name associated with the sample processing state.
   */
  async function getSampleStateName_API({tag}) {
    const res = await client.get(`/states/samples/${tag}/name`)
    return res.data 
  }

  const useGetSampleStateName = (APIParams = {tag}, useQueryOptions = {staleTime : Infinity}) => {
    return useQuery({
      queryKey: ["getSampleStateName", APIParams.tag],
      queryFn: () => getSampleStateName_API({...APIParams}),
      ...useQueryOptions
    })
  }

  /**
   * @description Retrieves the color that is associated with the given sample processing state. Endpoint: `/api/states/samples/${state}/color`
   * @returns {String} - The color associated with the sample processing state in hex code.
   */
  async function getSampleStateColor_API({tag}) {
    const res = await client.get(`/states/samples/${tag}/color`)
    return res.data 
  }

  const useGetSampleStateColor = (APIParams = {tag}, useQueryOptions = {staleTime : Infinity}) => {
    return useQuery({
      queryKey: ["getSampleStateColor", APIParams.tag],
      queryFn: () => getSampleStateColor_API({...APIParams}),
      ...useQueryOptions
    })
  }

  /**
   * @description Retrieves all submission states with their tag, name, color and whether they are in use. Endpoint: `/api/states/submissions`
   */
  async function getSubmissionStates_API() {
    const res = await client.get(`/states/submissions`)
    return res.data
  }

  const useGetSubmissionStates = (useQueryOptions = { staleTime: 60000 }) => {
    return useQuery({
      queryKey: ["getSubmissionStates"],
      queryFn: () => getSubmissionStates_API(),
      ...useQueryOptions
    })
  }

  /**
   * @description Retrieves all sample processing states with their tag, name, color and whether they are in use. Endpoint: `/api/states/processings`
   */
  async function getProcessingStates_API() {
    const res = await client.get(`/states/processings`)
    return res.data
  }

  const useGetProcessingStates = (useQueryOptions = { staleTime: 60000 }) => {
    return useQuery({
      queryKey: ["getProcessingStates"],
      queryFn: () => getProcessingStates_API(),
      ...useQueryOptions
    })
  }

  /**
   * @description Creates a new submission state (admin only). Endpoint: `POST /api/states/submissions`
   * @param {Object} props
   * @param {String} props.name - The name of the new state
   * @param {String} props.color - The hex color of the new state
   * @param {Number} [props.tag] - The optional state tag (display order); allocated by the backend if not given
   */
  async function postSubmissionState_API({ name, color, tag }) {
    const res = await client.post(`/states/submissions`, { name, color, tag })
    return res.data
  }

  const usePostSubmissionState = (useMutationOptions = {}) => {
    return useMutation({
      mutationFn: (APIParams) => postSubmissionState_API({ ...APIParams }),
      ...useMutationOptions
    })
  }

  /**
   * @description Creates a new sample processing state (admin only). Endpoint: `POST /api/states/processings`
   * @param {Object} props
   * @param {String} props.name - The name of the new state
   * @param {String} props.color - The hex color of the new state
   * @param {Number} [props.tag] - The optional state tag (display order); allocated by the backend if not given
   */
  async function postProcessingState_API({ name, color, tag }) {
    const res = await client.post(`/states/processings`, { name, color, tag })
    return res.data
  }

  const usePostProcessingState = (useMutationOptions = {}) => {
    return useMutation({
      mutationFn: (APIParams) => postProcessingState_API({ ...APIParams }),
      ...useMutationOptions
    })
  }

  /**
   * @description Updates the name and/or color of a submission state; the tag is immutable (admin only). Endpoint: `PATCH /api/states/submissions/{tag}`
   * @param {Object} props
   * @param {Number|String} props.tag - The immutable tag of the state
   * @param {String} props.name - The new name of the state
   * @param {String} props.color - The new hex color of the state
   */
  async function patchSubmissionState_API({ tag, name, color }) {
    const res = await client.patch(`/states/submissions/${tag}`, { name, color })
    return res.data
  }

  const usePatchSubmissionState = (useMutationOptions = {}) => {
    return useMutation({
      mutationFn: (APIParams) => patchSubmissionState_API({ ...APIParams }),
      ...useMutationOptions
    })
  }

  /**
   * @description Updates the name and/or color of a sample processing state; the tag is immutable (admin only). Endpoint: `PATCH /api/states/processings/{tag}`
   * @param {Object} props
   * @param {Number|String} props.tag - The immutable tag of the state
   * @param {String} props.name - The new name of the state
   * @param {String} props.color - The new hex color of the state
   */
  async function patchProcessingState_API({ tag, name, color }) {
    const res = await client.patch(`/states/processings/${tag}`, { name, color })
    return res.data
  }

  const usePatchProcessingState = (useMutationOptions = {}) => {
    return useMutation({
      mutationFn: (APIParams) => patchProcessingState_API({ ...APIParams }),
      ...useMutationOptions
    })
  }

  /**
   * @description Deletes a submission state; states in use can not be deleted (admin only). Endpoint: `DELETE /api/states/submissions/{tag}`
   * @param {Object} props
   * @param {Number|String} props.tag - The tag of the state to delete
   */
  async function deleteSubmissionState_API({ tag }) {
    const res = await client.delete(`/states/submissions/${tag}`)
    return res.data
  }

  const useDeleteSubmissionState = (useMutationOptions = {}) => {
    return useMutation({
      mutationFn: (APIParams) => deleteSubmissionState_API({ ...APIParams }),
      ...useMutationOptions
    })
  }

  /**
   * @description Deletes a sample processing state; states in use can not be deleted (admin only). Endpoint: `DELETE /api/states/processings/{tag}`
   * @param {Object} props
   * @param {Number|String} props.tag - The tag of the state to delete
   */
  async function deleteProcessingState_API({ tag }) {
    const res = await client.delete(`/states/processings/${tag}`)
    return res.data
  }

  const useDeleteProcessingState = (useMutationOptions = {}) => {
    return useMutation({
      mutationFn: (APIParams) => deleteProcessingState_API({ ...APIParams }),
      ...useMutationOptions
    })
  }

  return {
    useGetStateName,
    useGetStateColor,
    useGetSampleStateName,
    useGetSampleStateColor,
    useGetSubmissionStates,
    useGetProcessingStates,
    usePostSubmissionState,
    usePostProcessingState,
    usePatchSubmissionState,
    usePatchProcessingState,
    useDeleteSubmissionState,
    useDeleteProcessingState
  };
}
