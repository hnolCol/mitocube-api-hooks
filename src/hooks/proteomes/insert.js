import { useQuery, useMutation } from "@tanstack/react-query"

export function createPostProteomeAPI(client) {

    /**
     * @description Adds a proteome to the database (e.g. downloads from Uniprot) and updates the 
     * sequence information as well as gene names. Does not delete existing proteins in the database if
     * they are not present in the new version of the reference proteome. 
     * @param {Object} props
     * @param {String} props.proteome_tag - Proteome Tag (starting with UP) Mulitple strings should be separated using a semicolon (;) 
     * @param {Boolean} props.reviewed - If only reviewed proteins from the Uniprot database should be loaded.
     * @param {Boolean} props.one_per_gene - If only the canonical entries (one sequence per gene) should be loaded.
     * @returns 
     */
    async function postProteome_API({tag, proteome_tag, reviewed = null, one_per_gene = null}){
        //accept both tag and proteome_tag - the tag of the proteome is passed as
        //proteome_tag to the API (missing params result in a 422 from the API).
        const proteomeTag = proteome_tag ?? tag
        //if reviewed is not given, the param is omitted so the API preserves the
        //reviewed state of an existing proteome (the API defaults to true for new proteomes).
        const params = {proteome_tag : proteomeTag}
        if (reviewed !== null && reviewed !== undefined) params.reviewed = reviewed
        if (one_per_gene !== null && one_per_gene !== undefined) params.one_per_gene = one_per_gene
        //fetch availabe features from the API. Reconsider /details 
        const res = await client.post(`/proteomes`,{}, {params} )
        return res.data
    }

    const usePostProteome = (useMutationOptions = {}) => {
        return useMutation({
            mutationFn: (APIParams) => postProteome_API({...APIParams}),
            ...useMutationOptions
        })
    }

    return {
        usePostProteome
    }

}

export function createPostCustomProteinAPI(client) {

    /**
     * @description Adds a manually defined protein entry (e.g. an artificial antibody) to a custom
     * proteome (e.g. the control proteome). Requires at least curator rights. Non-custom (e.g. Uniprot)
     * proteomes cannot be modified.
     * @param {Object} props
     * @param {String} props.proteome_tag - The tag of the custom proteome (e.g. "ctrl")
     * @param {String} props.tag - The tag of the protein entry
     * @param {String} props.gene_name - The gene name of the protein
     * @param {String} props.protein_name - The protein name of the protein
     * @param {String} props.sequence - The amino acid sequence (optional)
     * @returns {Object} {message, proteome_tag, protein_tag}
     */
    async function postCustomProtein_API({proteome_tag, tag, gene_name, protein_name, sequence = null}){
        const res = await client.post(`/proteomes/${proteome_tag}/custom_protein`, {
            tag,
            gene_name,
            protein_name,
            sequence
        })
        return res.data
    }

    const usePostCustomProtein = (useMutationOptions = {}) => {
        return useMutation({
            mutationFn: (APIParams) => postCustomProtein_API({...APIParams}),
            ...useMutationOptions
        })
    }

    return {
        usePostCustomProtein
    }

}
