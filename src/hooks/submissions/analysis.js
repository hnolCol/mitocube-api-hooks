import { useQuery, useQueries, useMutation } from "@tanstack/react-query"

export function createSubmissionAnalysisAPI(client) {
  
    async function getSubmissionPCA_API({ tag, annotation_tag }) {
    const res = await client.get(`/submissions/analysis/${tag}/pca`, {
      params: { annotation_tag },
    });
      return res.data;
      
  }

function useGetSubmissionPCA(APIParams = {tag, annotation_tag}, useQueryOptions = {}) {

  return useQuery({
    queryKey: ["getSubmissionPCA", APIParams?.tag, APIParams?.annotation_tag],
    queryFn: async () => {
      return getSubmissionPCA_API({ ...APIParams });
    },
    enabled: true,
    ...useQueryOptions,
  });
}
    
/**
 * @description Returns the condition applications defined for the submission
 * @param {Object} props 
 * @param {String} props.tag The submission tag.
 * @param {String} props.ca_tag_left - The condition application tag for the left condition.
 * @param {String} props.ca_tag_right - The condition application tag for the right condition. Multiple ca_tags can be provided, separated by semicolons.
 * @param {String} props.annotation_tag - The annotation tag to use for the features.
 * @param {Boolean} props.impute - Whether to impute missing values.
 * @returns {Object} The PCA data for the submission
 */
async function getSubmissionVolcano_API({ tag, ca_tag_left, ca_tag_right, annotation_tag,  impute, equal_variance, within_attribute_tags, within_ca_tags, level, unimod_ids }) {
    const res = await client.get(`/submissions/analysis/${tag}/volcano`, {
        params: { ca_tag_left, ca_tag_right, annotation_tag, impute, equal_variance, within_attribute_tags, within_ca_tags, level, unimod_ids}
    })
    return res.data
}

const useGetSubmissionVolcano = (APIParams = {tag, ca_tag_left, ca_tag_right, annotation_tag, impute : false, equal_variance : false, within_attribute_tags, within_ca_tags, level, unimod_ids}, useQueryOptions = { staleTime: 500}) => {
    return useQuery({
        queryKey: ["getSubmissionVolcano", APIParams.tag, APIParams.ca_tag_left, APIParams.ca_tag_right, APIParams.annotation_tag, APIParams.impute, APIParams.equal_variance, APIParams.within_attribute_tags, APIParams.within_ca_tags, APIParams.level, APIParams.unimod_ids],
        queryFn: () => getSubmissionVolcano_API({ ...APIParams }),
        ...useQueryOptions
    })
}
    
    const useGetSubmissionVolcanos = (APIParams = {testParams : []}, useQueryOptions = {}) => {
        return useQueries(
            {queries: APIParams.testParams.map((testParam) => ({
                queryKey: ["getVolcanoData", testParam.tag,
                    testParam.ca_tag_left,
                    testParam.ca_tag_right,
                    testParam.annotation_tag, testParam.impute, testParam.equal_variance, testParam.within_attribute_tags, testParam.within_ca_tags, testParam.level, testParam.unimod_ids],
                queryFn: () => getSubmissionVolcano_API({ ...testParam }),
                staleTime: Infinity,
                ...useQueryOptions
            }))}
        )
    }

    
    
/**
 * @description Returns the heatmap data for the submission
 * @param {Object} props 
 * @param {String} props.tag The submission tag.
 * @param {String} props.annotation_tag - The annotation tag to use to filter features. Only features associated with this annotation tag will be included in the heatmap.
 * @param {String} props.sample_tags - Semicolon-separated sample tags. If given, the statistics are performed only on this subset of samples.
 * @returns {Object} The heatmap data for the submission
 */
async function getSubmissionHeatmap_API({ tag, annotation_tag, n_clusters, fdr, sample_tags, level, unimod_ids }) {
    const res = await client.get(`/submissions/analysis/${tag}/heatmap`, {
        params: { annotation_tag, n_clusters, fdr, sample_tags, level, unimod_ids }
    })
    return res.data
}


const useGetSubmissionHeatmap = (APIParams = {tag, annotation_tag, n_clusters, fdr, sample_tags, level, unimod_ids}, useQueryOptions = { staleTime: 50000}) => {
    return useQuery({
        queryKey: ["getSubmissionHeatmap", APIParams.tag, APIParams.annotation_tag, APIParams.n_clusters, APIParams.fdr, APIParams.sample_tags, APIParams.level, APIParams.unimod_ids],
        queryFn: () => getSubmissionHeatmap_API({ ...APIParams }),
        ...useQueryOptions
    })
}
    
    

    async function getSubmissionAnnotationNetwork_API({ tag, annotation_group_tag }) {
        const res = await client.get(`/submissions/analysis/${tag}/annotations/network`, {
            params: { annotation_group_tag }
        })
        return res.data
    }


    const useGetSubmissionAnnotationNetwork = (APIParams = {tag, annotation_group_tag}, useQueryOptions = { staleTime: 500}) => {
        return useQuery({
            queryKey: ["getSubmissionAnnotationNetwork", APIParams.tag, APIParams.annotation_group_tag],
            queryFn: () => getSubmissionAnnotationNetwork_API({ ...APIParams }),
            ...useQueryOptions
        })
    }


    /**
     * @description Checks if the submission has precursor (quantification) data. Endpoint: GET '/api/submissions/{submission_tag}/quantifications/exists'
     * @param {Object} props
     * @param {String} props.submission_tag - The tag of the submission.
     * @returns {Boolean} True if the submission has precursor data, false otherwise.
     */
    async function getSubmissionHasPrecursors_API({ submission_tag }) {
        const res = await client.get(`/submissions/${submission_tag}/quantifications/exists`, {
            params: { quantification_type: "precursors" }
        })
        return res.data
    }

    const useGetSubmissionHasPrecursors = (APIParams = {submission_tag}, useQueryOptions = { staleTime: Infinity }) => {
        return useQuery({
            queryKey: ["getSubmissionHasPrecursors", APIParams.submission_tag],
            queryFn: () => getSubmissionHasPrecursors_API({ ...APIParams }),
            ...useQueryOptions
        })
    }

    /**
     * @description Returns the unique proteins connected to condition applications or genotypes of the submission's samples (e.g. knockdown, overexpression or immunoprecipitation targets), with their sources.
     * @param {Object} props
     * @param {String} props.tag The submission tag.
     * @returns {Object} The submission tag and the list of targets with sources.
     */
    async function getSubmissionQCTargets_API({ tag }) {
        const res = await client.get(`/submissions/analysis/${tag}/qc/targets`)
        return res.data
    }

    const useGetSubmissionQCTargets = (APIParams = {tag}, useQueryOptions = { staleTime: Infinity }) => {
        return useQuery({
            queryKey: ["getSubmissionQCTargets", APIParams.tag],
            queryFn: () => getSubmissionQCTargets_API({ ...APIParams }),
            ...useQueryOptions
        })
    }

    async function getSubmissionCompare_API({ comparisons }) {
        const res = await client.post(`/submissions/analysis/compare`, comparisons)
        return res.data
    }

    const usePostSubmissionCompare = (useMutationOptions = {}) => {
        return useMutation({mutationFn: (APIParams) => getSubmissionCompare_API({...APIParams}), ...useMutationOptions})
    }   



  return {
    useGetSubmissionPCA,
    useGetSubmissionVolcano,
    useGetSubmissionVolcanos,
    useGetSubmissionHeatmap,
    useGetSubmissionAnnotationNetwork,
    useGetSubmissionHasPrecursors,
    useGetSubmissionQCTargets,
    usePostSubmissionCompare
  };
}


