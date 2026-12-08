import { useQuery  } from "@tanstack/react-query"

export function createQueryProteomeAPI(client) {

    /**
     *  Get a proteome by its tag
     * @param {Object} props 
     * @param {Number} props.tag The proteome tag
     * @returns {}
     */
    async function getProteomeBySearchString_API({search_string, limit}) {
        const res = await client.get(`/proteomes/q`, { params: { search_string, limit } })
        return res.data
    }

    const useGetProteomeBySearchString = (APIParams = {search_string, limit}, useQueryOptions = {}) => {
        return useQuery({
            queryKey: ["getProteome", APIParams.search_string, APIParams.limit],
            queryFn: () => getProteomeBySearchString_API({...APIParams}),
            ...useQueryOptions
        })
    }

    /**
     *  Get a proteome by its tag
     * @param {Object} props 
     * @param {Number} props.tag The proteome tag
     * @returns {}
     */
    async function getProteome_API({tag}) {
        const res = await client.get(`/proteomes/${tag}`)
        return res.data
    }

    const useGetProteome = (APIParams = {tag}, useQueryOptions = {}) => {
        return useQuery({
            queryKey: ["getProteome", APIParams.tag],
            queryFn: () => getProteome_API({...APIParams}),
            ...useQueryOptions
        })
    }


    /**
     *  Get a proteome by its tag
     * @param {Object} props 
     * @param {Number} props.tag The proteome tag
     * @returns {}
     */
    async function getProteomeText_API({tag}) {
        const res = await client.get(`/proteomes/${tag}/text`)
        return res.data
    }

    const useGetProteomeText = (APIParams = {tag}, useQueryOptions = {}) => {
        return useQuery({
            queryKey: ["getProteomeText", APIParams.tag],
            queryFn: () => getProteomeText_API({...APIParams}),
            ...useQueryOptions
        })
    }



    /**
     *  Get a proteome by its tag
     * @param {Object} props 
     * @param {Number} props.tag The proteome tag
     * @returns {}
     */
    async function getProteomeCreatedAt_API({tag}) {
        const res = await client.get(`/proteomes/${tag}/created_at`)
        return res.data
    }

    const useGetProteomeCreatedAt = (APIParams = {tag}, useQueryOptions = {}) => {
        return useQuery({
            queryKey: ["getProteomeCreatedAt", APIParams.tag],
            queryFn: () => getProteomeCreatedAt_API({...APIParams}),
            ...useQueryOptions
        })
    }



    /**
     *  Get if a proteome is currently updating
     * @param {Object} props 
     * @param {Number} props.tag The proteome tag
     * @returns {}
     */
    async function getProteomeIsUpdating_API({tag}) {
        const res = await client.get(`/proteomes/${tag}/is_updating`)
        return res.data
    }

    const useGetProteomeIsUpdating = (APIParams = {tag}, useQueryOptions = {}) => {
        return useQuery({
            queryKey: ["getProteomeIsUpdating", APIParams.tag],
            queryFn: () => getProteomeIsUpdating_API({...APIParams}),
            ...useQueryOptions
        })
    }

    /**
     *  Get a proteome by its tag
     * @param {Object} props 
     * @param {Number} props.tag The proteome tag
     * @returns {import("../permissions/types").PermissionResponse}
     */
    async function getProteomePermissions_API({}) {
        const res = await client.get(`/proteomes/permissions`)
        return res.data
    }

    const useGetProteomePermissions = (APIParams = {}, useQueryOptions = {}) => {
        return useQuery({
            queryKey: ["getProteomePermissions"],
            queryFn: () => getProteomePermissions_API({...APIParams}),
            ...useQueryOptions
        })
    }



    /**
     *  Get all proteome tags that are custom proteomes (e.g. the control proteome).
     *  Custom proteomes can be extended by manually inserted protein entries.
     * @param {Object} props 
     * @returns {Array<String>} The custom proteome tags
     */
    async function getCustomProteomes_API() {
        const res = await client.get(`/proteomes/custom`)
        return res.data
    }

    const useGetCustomProteomes = (APIParams = {}, useQueryOptions = {}) => {
        return useQuery({
            queryKey: ["getCustomProteomes"],
            queryFn: () => getCustomProteomes_API({...APIParams}),
            ...useQueryOptions
        })
    }


    /**
     *  Get if a protein with the given tag already exists and to which proteome it belongs.
     * @param {Object} props 
     * @param {String} props.tag The protein tag
     * @returns {Object} {exists : Boolean, proteome_tag : String|null}
     */
    async function getProteinExists_API({tag}) {
        const res = await client.get(`/proteomes/protein_exists/${tag}`)
        return res.data
    }

    const useGetProteinExists = (APIParams = {tag}, useQueryOptions = {}) => {
        return useQuery({
            queryKey: ["getProteinExists", APIParams.tag],
            queryFn: () => getProteinExists_API({...APIParams}),
            ...useQueryOptions
        })
    }


    /**
     *  Get if a proteome is a custom proteome (e.g. the control proteome).
     * @param {Object} props 
     * @param {String} props.tag The proteome tag
     * @returns {Boolean}
     */
    async function getProteomeIsCustom_API({tag}) {
        const res = await client.get(`/proteomes/${tag}/is_custom`)
        return res.data
    }

    const useGetProteomeIsCustom = (APIParams = {tag}, useQueryOptions = {}) => {
        return useQuery({
            queryKey: ["getProteomeIsCustom", APIParams.tag],
            queryFn: () => getProteomeIsCustom_API({...APIParams}),
            ...useQueryOptions
        })
    }


    /**
     *  Get if a proteome was imported with reviewed entries only.
     *  Used as the default for the reviewed setting when updating a proteome.
     * @param {Object} props 
     * @param {String} props.tag The proteome tag
     * @returns {Boolean}
     */
    async function getProteomeIsReviewed_API({tag}) {
        const res = await client.get(`/proteomes/${tag}/is_reviewed`)
        return res.data
    }

    const useGetProteomeIsReviewed = (APIParams = {tag}, useQueryOptions = {}) => {
        return useQuery({
            queryKey: ["getProteomeIsReviewed", APIParams.tag],
            queryFn: () => getProteomeIsReviewed_API({...APIParams}),
            ...useQueryOptions
        })
    }

    /**
     *  Get if a proteome was imported with one sequence per gene (the gene-centric
     *  canonical entries) instead of all UniprotKB entries of the proteome.
     *  Used as the default for the one-per-gene setting when updating a proteome.
     * @param {Object} props 
     * @param {String} props.tag The proteome tag
     * @returns {Boolean}
     */
    async function getProteomeIsOnePerGene_API({tag}) {
        const res = await client.get(`/proteomes/${tag}/is_one_per_gene`)
        return res.data
    }

    const useGetProteomeIsOnePerGene = (APIParams = {tag}, useQueryOptions = {}) => {
        return useQuery({
            queryKey: ["getProteomeIsOnePerGene", APIParams.tag],
            queryFn: () => getProteomeIsOnePerGene_API({...APIParams}),
            ...useQueryOptions
        })
    }

    /**
     *  Get the updating state and the insert progress of a proteome.
     *  The progress (n_inserted of n_total entries) refers to the insertion of
     *  the proteome entries into the database. The counters are null while the
     *  proteome is not being updated or while the download is still in progress.
     * @param {Object} props 
     * @param {String} props.tag The proteome tag
     * @returns {Object} {updating, n_total, n_inserted}
     */
    async function getProteomeUpdateProgress_API({tag}) {
        const res = await client.get(`/proteomes/${tag}/update_progress`)
        return res.data
    }

    const useGetProteomeUpdateProgress = (APIParams = {tag}, useQueryOptions = {}) => {
        return useQuery({
            queryKey: ["getProteomeUpdateProgress", APIParams.tag],
            queryFn: () => getProteomeUpdateProgress_API({...APIParams}),
            ...useQueryOptions
        })
    }

    return {
        useGetProteomeBySearchString,
        useGetProteome,
        useGetProteomeText,
        useGetProteomeCreatedAt,
        useGetProteomeIsUpdating,
        useGetProteomePermissions,
        useGetCustomProteomes,
        useGetProteomeIsCustom,
        useGetProteomeIsReviewed,
        useGetProteomeIsOnePerGene,
        useGetProteomeUpdateProgress,
        useGetProteinExists

    }

}
