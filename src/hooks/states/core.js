
import { useQuery } from "@tanstack/react-query"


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

  return {
    useGetStateName,
    useGetStateColor,
    useGetSampleStateName,
    useGetSampleStateColor
  };
}
