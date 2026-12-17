import { useMutation } from "@tanstack/react-query"

export function createModifyAnnotationsAPI(client) {
        
    /**
     * @description Creates a new annotation.
     * @return {Boolean}
     */

    async function postAnnotations_API({ text, description, publication, pubmed_id, source, protein_tags, group_tag, submission_tags}) {
        const res = await client.post(`/annotations/`, { text, description, publication, pubmed_id, source, protein_tags, group_tag, submission_tags})
        return res.data
    }

    const usePostAnnotations = (useMutationOptions = {}) => {
        return useMutation({
            mutationFn: (APIParams) => postAnnotations_API ({ ...APIParams}),
            ...useMutationOptions
        });
    }

    /**
     * @description Updates annotations.
     * @return {Boolean}
     */

    async function updateAnnotations_API({ tag, text, description, publication, pubmed_id, source, protein_tags, group_tag, submission_tags}) {
        const res = await client.put(`/annotations/${tag}`, { tag, text, description, publication, pubmed_id, source, protein_tags, group_tag, submission_tags})
        return res.data
    }

    const useUpdateAnnotations = (useMutationOptions = {}) => {
        return useMutation({
            mutationFn: (APIParams) => updateAnnotations_API ({ ...APIParams}),
            ...useMutationOptions
        });
    }

    /**
     * @description Deletes an annotation by its tag.
     * @param {Object} props
     * @param {String} props.tag - The annotation tag
     */

    async function deleteAnnotations_API({ tag }) {
        const res = await client.delete(`/annotations/${tag}`)
        return res.data
    }

    const useDeleteAnnotations = (useMutationOptions = {}) => {
        return useMutation({
            mutationFn: (APIParams) => deleteAnnotations_API({...APIParams}),
            ...useMutationOptions
        });
    }

    /**
     * @description Creates a new annotation group.
     * @return {Boolean}
     */

    async function postAnnotationGroup_API({ text, description, source, url }) {
        const res = await client.post(`/annotations/groups/`, { text, description, source, url })
        return res.data
    }

    const usePostAnnotationGroup = (useMutationOptions = {}) => {
        return useMutation({
            mutationFn: (APIParams) => postAnnotationGroup_API ({ ...APIParams}),
            ...useMutationOptions
        });
    }   
        


    /**
     * @description Update annotation group from url 
     * @returns 
     */

    async function updateAnnotationGroup_API({ tag }) {
        const res = await client.post(`/annotations/groups/${tag}/update`)
        return res.data
    }

    const useUpdateAnnotationGroup = (useMutationOptions = {}) => {
        return useMutation({
            mutationFn: (APIParams) => updateAnnotationGroup_API ({ ...APIParams}),
            ...useMutationOptions
        });
    }

    /** 
     * @description Edit an annotation group.
     * @returns 
     */
    async function editAnnotationGroup_API({ tag, text, description, source, url }) {
        const res = await client.put(`/annotations/groups/${tag}`, { tag, text, description, source, url })
        return res.data
    }

    const useEditAnnotationGroup = (useMutationOptions = {}) => {
        return useMutation({
            mutationFn: (APIParams) => editAnnotationGroup_API ({ ...APIParams}),
            ...useMutationOptions
        });
    }

    /**
     * @description Triggers a background update of the KEGG metabolic pathway
     * annotations for the given proteomes (or all UniProt reference proteomes
     * in the database when no proteome tags are given).
     * @param {Object} props
     * @param {String} props.proteome_tags - Semicolon-separated UniProt proteome tags
     * @returns {Object} - Message and the list of proteomes being updated.
     */

    async function updateKeggPathwayAnnotations_API({ proteome_tags } = {}) {
        const res = await client.post(`/annotations/kegg_pathways/update`, null, { params: { proteome_tag: proteome_tags } })
        return res.data
    }

    const useUpdateKeggPathwayAnnotations = (useMutationOptions = {}) => {
        return useMutation({
            mutationFn: (APIParams) => updateKeggPathwayAnnotations_API ({ ...APIParams}),
            ...useMutationOptions
        });
    }

    /**
     * @description Triggers a background update of the Reactome and Wiki pathway
     * annotations for the given proteomes (or all UniProt reference proteomes
     * in the database when no proteome tags are given). The database is only
     * written after the download succeeded for all selected proteomes.
     * @description Triggers a background update of the WikiPathways pathway
     * annotations for the given proteomes (or all UniProt reference proteomes
     * in the database when no proteome tags are given).
     * @param {Object} props
     * @param {String} props.proteome_tags - Semicolon-separated UniProt proteome tags
     * @returns {Object} - Message and the list of proteomes being updated.
     */

    async function updateReactomePathwayAnnotations_API({ proteome_tags } = {}) {
        const res = await client.post(`/annotations/reactome/update`, null, { params: { proteome_tag: proteome_tags } })
        return res.data
    }

    const useUpdateReactomePathwayAnnotations = (useMutationOptions = {}) => {
        return useMutation({
            mutationFn: (APIParams) => updateReactomePathwayAnnotations_API ({ ...APIParams}),
            ...useMutationOptions
        });
    }
    
    
            async function updateWikiPathwayAnnotations_API({ proteome_tags } = {}) {
        const res = await client.post(`/annotations/wikipathways/update`, null, { params: { proteome_tag: proteome_tags } })
        return res.data
    }

    const useUpdateWikiPathwayAnnotations = (useMutationOptions = {}) => {
        return useMutation({
            mutationFn: (APIParams) => updateWikiPathwayAnnotations_API ({ ...APIParams}),
            ...useMutationOptions
        });
    }

    return {
        usePostAnnotations,
        useUpdateAnnotations,
        useDeleteAnnotations,
        usePostAnnotationGroup,
        useUpdateAnnotationGroup,
        useEditAnnotationGroup,
        useUpdateKeggPathwayAnnotations,
        useUpdateReactomePathwayAnnotations,
        useUpdateWikiPathwayAnnotations
    };
}