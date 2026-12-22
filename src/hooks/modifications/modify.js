import { useMutation } from "@tanstack/react-query"

/**
 * Modification entity write hooks (curator only on the backend).
 * The modification is stored as a node carrying both labels (:Modification:Trait).
 */
export function createModifyModificationsAPI(client) {

    /**
     * @description Inserts a new modification trait. Endpoint: POST '/api/modifications'
     * @param {Object} props
     * @param {String} props.attribute_tag - The attribute tag the modification is a trait of, e.g. 'att_peptide_modification'.
     * @param {String} props.value - The trait value, e.g. 'phosphorylation' (must not contain ':').
     * @param {String} props.text - The display name, e.g. 'Phosphorylation'.
     * @param {String} [props.description] - Description of the modification.
     * @param {Number} [props.priority=500] - Display priority of the trait.
     * @param {Number} props.unimod_id - The UniMod accession number, e.g. 21.
     * @param {String} [props.prefix] - Short display prefix used in site notations, e.g. 'p' (pS473).
     * @param {Number} props.mass_shift - Monoisotopic mass shift in dalton, e.g. 79.966331.
     * @param {String[]} [props.amino_acids] - One-letter amino acid codes the modification can target, e.g. ['S', 'T', 'Y'].
     * @param {Boolean} [props.hidden=false] - If True, only selectable where the parent attribute gates it.
     * @returns {Boolean} If insertion was successful
     */
    async function postModification_API({ attribute_tag, value, text, description, priority, unimod_id, prefix, mass_shift, amino_acids, hidden }) {
        const res = await client.post(`/modifications`, {
            attribute_tag, value, text, description, priority, unimod_id, prefix, mass_shift, amino_acids, hidden
        })
        return res.data
    }

    const usePostModification = (useMutationOptions = {}) => {
        return useMutation({
            mutationFn: (APIParams) => postModification_API({ ...APIParams }),
            ...useMutationOptions
        })
    }

    /**
     * @description Updates a modification trait by its tag. Endpoint: PATCH '/api/modifications/{trait_tag}'
     * @param {Object} props
     * @param {String} props.tag - The modification trait tag, e.g. 'att_peptide_modification:phosphorylation'.
     * @param {Object} props.modification - The full modification base model (attribute_tag, value, text, description,
     *        priority, unimod_id, prefix, mass_shift, amino_acids, hidden).
     * @returns {Boolean} If the update was successful
     */
    async function editModification_API({ tag, modification }) {
        const res = await client.patch(`/modifications/${tag}`, modification)
        return res.data
    }

    const useEditModification = (useMutationOptions = {}) => {
        return useMutation({
            mutationFn: (APIParams) => editModification_API({ ...APIParams }),
            ...useMutationOptions
        })
    }

    /**
     * @description Deletes a modification trait by its tag. Endpoint: DELETE '/api/modifications/{trait_tag}'
     * @param {Object} props
     * @param {String} props.tag - The modification trait tag.
     * @returns {Boolean} If the deletion was successful
     */
    async function deleteModification_API({ tag }) {
        const res = await client.delete(`/modifications/${tag}`)
        return res.data
    }

    const useDeleteModification = (useMutationOptions = {}) => {
        return useMutation({
            mutationFn: (APIParams) => deleteModification_API({ ...APIParams }),
            ...useMutationOptions
        })
    }

    return {
        usePostModification,
        useEditModification,
        useDeleteModification
    }

}
