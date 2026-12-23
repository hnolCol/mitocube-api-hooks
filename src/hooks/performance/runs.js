import { useQuery, useMutation } from "@tanstack/react-query"

export function createPerformanceRunsAPI(client) {
    /**
     * @description Returns the QC runs, optionally filtered by instrument and QC standard. Requires at least curator rights. Endpoint: GET '/api/performance/runs'
     * @param {Object} props
     * @param {String} [props.instrument_name_tag] - The instrument to filter the runs by.
     * @param {String} [props.qc_standard_tag] - The QC standard to filter the runs by.
     * @param {String} [props.condition_application_tag] - The condition application to filter the runs by.
     * @param {Number} [props.limit=50] - The limit of runs to return.
     * @returns {Object[]} The QC runs.
     */
    async function getPerformanceRuns_API({ instrument_name_tag, qc_standard_tag, condition_application_tag, limit }) {
        const res = await client.get(`/performance/runs`, {
            params: { instrument_name_tag, qc_standard_tag, condition_application_tag, limit }
        })
        return res.data
    }

    const useGetPerformanceRuns = (APIParams = { instrument_name_tag, qc_standard_tag, condition_application_tag, limit }, useQueryOptions = {}) => {
        return useQuery({
            queryKey: ["getPerformanceRuns", APIParams.instrument_name_tag, APIParams.qc_standard_tag, APIParams.condition_application_tag, APIParams.limit],
            queryFn: () => getPerformanceRuns_API({ ...APIParams }),
            ...useQueryOptions
        });
    }

    /**
     * @description Counts the QC runs, optionally grouped by instrument. Requires at least curator rights. Endpoint: GET '/api/performance/runs/count'
     * @param {Object} props
     * @param {Boolean} [props.by_instrument=false] - If true, the runs are counted per instrument.
     * @returns {Number|Object[]} The number of QC runs.
     */
    async function getPerformanceRunCount_API({ by_instrument }) {
        const res = await client.get(`/performance/runs/count`, {
            params: { by_instrument }
        })
        return res.data
    }

    const useGetPerformanceRunCount = (APIParams = { by_instrument }, useQueryOptions = {}) => {
        return useQuery({
            queryKey: ["getPerformanceRunCount", APIParams.by_instrument],
            queryFn: () => getPerformanceRunCount_API({ ...APIParams }),
            ...useQueryOptions
        });
    }

    /**
     * @description Returns a QC run by its tag. Requires at least curator rights. Endpoint: GET '/api/performance/runs/{run_tag}'
     * @param {Object} props
     * @param {String} props.tag - The tag of the QC run.
     * @returns {Object} The QC run data.
     */
    async function getPerformanceRunByTag_API({ tag }) {
        const res = await client.get(`/performance/runs/${tag}`)
        return res.data
    }

    const useGetPerformanceRunByTag = (APIParams = { tag }, useQueryOptions = {}) => {
        return useQuery({
            queryKey: ["getPerformanceRunByTag", APIParams.tag],
            queryFn: () => getPerformanceRunByTag_API({ ...APIParams }),
            ...useQueryOptions
        });
    }

    /**
     * @description Returns the QCPrecursors that were recorded for a QC run. Requires at least curator rights. Endpoint: GET '/api/performance/runs/{run_tag}/precursors'
     * @param {Object} props
     * @param {String} props.tag - The tag of the QC run.
     * @returns {Object[]} The QCPrecursors of the QC run (precursor_tag, value, score, retention_time).
     */
    async function getPerformanceRunPrecursors_API({ tag }) {
        const res = await client.get(`/performance/runs/${tag}/precursors`)
        return res.data
    }

    const useGetPerformanceRunPrecursors = (APIParams = { tag }, useQueryOptions = {}) => {
        return useQuery({
            queryKey: ["getPerformanceRunPrecursors", APIParams.tag],
            queryFn: () => getPerformanceRunPrecursors_API({ ...APIParams }),
            ...useQueryOptions
        });
    }

    /**
     * @description Returns the RT drift of a QCPrecursor over QC runs. Requires at least curator rights. Endpoint: GET '/api/performance/rt_drift/{precursor_tag}'
     * @param {Object} props
     * @param {String} props.precursor_tag - The tag of the QCPrecursor.
     * @param {String} [props.instrument_name_tag] - The instrument to filter the runs by.
     * @param {String} [props.qc_standard_tag] - The QC standard to filter the runs by.
     * @param {String} [props.condition_application_tag] - The condition application to filter the runs by.
     * @param {Number} [props.start] - The start index of the runs to consider.
     * @param {Number} [props.end] - The end index of the runs to consider.
     * @returns {Object[]} The RT drift data over the QC runs.
     */
    async function getRTDrift_API({ precursor_tag, instrument_name_tag, qc_standard_tag, condition_application_tag, start, end }) {
        const res = await client.get(`/performance/rt_drift/${precursor_tag}`, {
            params: { instrument_name_tag, qc_standard_tag, condition_application_tag, start, end }
        })
        return res.data
    }

    const useGetRTDrift = (APIParams = { precursor_tag, instrument_name_tag, qc_standard_tag, condition_application_tag, start, end }, useQueryOptions = {}) => {
        return useQuery({
            queryKey: ["getRTDrift", APIParams.precursor_tag, APIParams.instrument_name_tag, APIParams.qc_standard_tag, APIParams.condition_application_tag, APIParams.start, APIParams.end],
            queryFn: () => getRTDrift_API({ ...APIParams }),
            ...useQueryOptions
        });
    }

    /**
     * @description Inserts a QC run into the database. The run is linked to the instrument it was acquired on, the user that acquired it and the QC standard used. The specific precursors can be provided directly with the run or added separately via the run's precursors endpoint. Requires at least curator rights. Endpoint: POST '/api/performance/runs/insert'
     * @param {Object} props
     * @param {String} props.tag - The tag of the QC run.
     * @param {String} props.instrument_name_tag - The instrument the run was acquired on.
     * @param {String} props.user_tag - The user that acquired the run.
     * @param {String} props.qc_standard_tag - The QC standard used to generate the run.
     * @param {Object} props.rt_peptides - The retention times of the QC peptides ({ peptide tag: retention time }).
     * @param {Number} props.quant_proteins - The number of quantified proteins.
     * @param {Number} props.quant_peptides - The number of quantified peptides.
     * @param {Number} props.quant_precursors - The number of quantified precursors.
     * @param {Number} props.quant_protein_groups - The number of quantified protein groups.
     * @param {Object[]} [props.qc_precursors] - The quantified QCPrecursors of the run ({ precursor_tag, value, score, retention_time }).
     * @param {String[]} [props.condition_application_tags] - The condition applications describing the run (e.g. column, gradient).
     * @param {Object} [props.group_attr] - Deprecated, use condition_application_tags instead.
     * @returns {Boolean} True if the insertion was successful.
     */
    async function postPerformanceRun_API({ tag, instrument_name_tag, user_tag, qc_standard_tag, rt_peptides, quant_proteins, quant_peptides, quant_precursors, quant_protein_groups, qc_precursors, condition_application_tags, group_attr }) {
        const res = await client.post(`/performance/runs/insert`, {
            tag, instrument_name_tag, user_tag, qc_standard_tag, rt_peptides, quant_proteins, quant_peptides, quant_precursors, quant_protein_groups, qc_precursors, condition_application_tags, group_attr
        })
        return res.data
    }

    const usePostPerformanceRun = (useMutationOptions = {}) => {
        return useMutation({
            mutationFn: (APIParams) => postPerformanceRun_API({ ...APIParams }),
            ...useMutationOptions
        });
    }

    /**
     * @description Adds quantified QCPrecursors to a QC run. Requires at least curator rights. Endpoint: POST '/api/performance/runs/{run_tag}/precursors'
     * @param {Object} props
     * @param {String} props.tag - The tag of the QC run.
     * @param {Object[]} props.precursors - The QCPrecursors to add ({ precursor_tag, value, score, retention_time }).
     * @returns {Boolean} True if the insertion was successful.
     */
    async function postPerformanceRunPrecursors_API({ tag, precursors }) {
        const res = await client.post(`/performance/runs/${tag}/precursors`, precursors)
        return res.data
    }

    const usePostPerformanceRunPrecursors = (useMutationOptions = {}) => {
        return useMutation({
            mutationFn: (APIParams) => postPerformanceRunPrecursors_API({ ...APIParams }),
            ...useMutationOptions
        });
    }

    /**
     * @description Deletes a QC run and all its relationships. Requires at least curator rights. Endpoint: DELETE '/api/performance/runs/{run_tag}'
     * @param {Object} props
     * @param {String} props.tag - The tag of the QC run.
     * @returns {Boolean} True if the deletion was successful.
     */
    async function deletePerformanceRun_API({ tag }) {
        const res = await client.delete(`/performance/runs/${tag}`)
        return res.data
    }

    const useDeletePerformanceRun = (useMutationOptions = {}) => {
        return useMutation({
            mutationFn: (APIParams) => deletePerformanceRun_API({ ...APIParams }),
            ...useMutationOptions
        });
    }

    return {
        useGetPerformanceRuns,
        useGetPerformanceRunCount,
        useGetPerformanceRunByTag,
        useGetPerformanceRunPrecursors,
        useGetRTDrift,
        usePostPerformanceRun,
        usePostPerformanceRunPrecursors,
        useDeletePerformanceRun
    };
}

export function createQCStandardsAPI(client) {
    /**
     * @description Returns the QC standards, optionally filtered by vendor. Requires at least curator rights. Endpoint: GET '/api/standards'
     * @param {Object} props
     * @param {String} [props.vendor] - The vendor to filter the standards by.
     * @returns {Object[]} The QC standards (tag, name, vendor, description, prefix, condition_application_tags).
     */
    async function getQCStandards_API({ vendor }) {
        const res = await client.get(`/standards`, {
            params: { vendor }
        })
        return res.data
    }

    const useGetQCStandards = (APIParams = { vendor }, useQueryOptions = {}) => {
        return useQuery({
            queryKey: ["getQCStandards", APIParams.vendor],
            queryFn: () => getQCStandards_API({ ...APIParams }),
            ...useQueryOptions
        });
    }

    /**
     * @description Returns a QC standard by its tag. Requires at least curator rights. Endpoint: GET '/api/standards/{standard_tag}'
     * @param {Object} props
     * @param {String} props.tag - The tag of the QC standard.
     * @returns {Object} The QC standard data (tag, name, vendor, description, prefix, condition_application_tags).
     */
    async function getQCStandardByTag_API({ tag }) {
        const res = await client.get(`/standards/${tag}`)
        return res.data
    }

    const useGetQCStandardByTag = (APIParams = { tag }, useQueryOptions = {}) => {
        return useQuery({
            queryKey: ["getQCStandardByTag", APIParams.tag],
            queryFn: () => getQCStandardByTag_API({ ...APIParams }),
            ...useQueryOptions
        });
    }

    /**
     * @description Inserts a QC standard into the database. The tag is calculated server-side as a hash of the identity fields (name, vendor); inserting an existing name/vendor combination is idempotent. Requires at least curator rights. Endpoint: POST '/api/standards/insert'
     * @param {Object} props
     * @param {String} props.name - The name of the standard (e.g. HeLa digest, BSA), part of the identity hash.
     * @param {String} props.vendor - The vendor of the standard, part of the identity hash.
     * @param {String} [props.description] - Free description text of the standard.
     * @param {String} [props.prefix] - Prefix for potential QC runs generated from this standard (e.g. Digest-QC, MS-QC).
     * @returns {String} The calculated tag of the standard.
     */
    async function postQCStandard_API({ name, vendor, description, prefix }) {
        const res = await client.post(`/standards/insert`, {
            name, vendor, description, prefix
        })
        return res.data
    }

    const usePostQCStandard = (useMutationOptions = {}) => {
        return useMutation({
            mutationFn: (APIParams) => postQCStandard_API({ ...APIParams }),
            ...useMutationOptions
        });
    }

    /**
     * @description Updates the mutable metadata (description, prefix) of a QC standard. The identity fields (name, vendor) and hence the tag are immutable. Fields that are not provided are left unchanged. Requires at least curator rights. Endpoint: PUT '/api/standards/{standard_tag}'
     * @param {Object} props
     * @param {String} props.tag - The tag of the QC standard.
     * @param {String} [props.description] - The new description text.
     * @param {String} [props.prefix] - The new run prefix.
     * @returns {Boolean} True if the update was successful.
     */
    async function putQCStandard_API({ tag, description, prefix }) {
        const res = await client.put(`/standards/${tag}`, {
            description, prefix
        })
        return res.data
    }

    const usePutQCStandard = (useMutationOptions = {}) => {
        return useMutation({
            mutationFn: (APIParams) => putQCStandard_API({ ...APIParams }),
            ...useMutationOptions
        });
    }

    /**
     * @description Replaces the condition applications linked to a QC standard. New QC runs inserted for this standard copy these condition applications. Requires at least curator rights. Endpoint: PUT '/api/standards/{standard_tag}/condition_applications'
     * @param {Object} props
     * @param {String} props.tag - The tag of the QC standard.
     * @param {String[]} props.condition_application_tags - The tags of the condition applications to link. An empty array removes all links.
     * @returns {Boolean} True if the links were set.
     */
    async function putQCStandardConditionApplications_API({ tag, condition_application_tags }) {
        const res = await client.put(`/standards/${tag}/condition_applications`, condition_application_tags)
        return res.data
    }

    const usePutQCStandardConditionApplications = (useMutationOptions = {}) => {
        return useMutation({
            mutationFn: (APIParams) => putQCStandardConditionApplications_API({ ...APIParams }),
            ...useMutationOptions
        });
    }

    /**
     * @description Deletes a QC standard. A standard can only be deleted if no QC run is linked to it. Requires at least curator rights. Endpoint: DELETE '/api/standards/{standard_tag}'
     * @param {Object} props
     * @param {String} props.tag - The tag of the QC standard.
     * @returns {Boolean} True if the deletion was successful.
     */
    async function deleteQCStandard_API({ tag }) {
        const res = await client.delete(`/standards/${tag}`)
        return res.data
    }

    const useDeleteQCStandard = (useMutationOptions = {}) => {
        return useMutation({
            mutationFn: (APIParams) => deleteQCStandard_API({ ...APIParams }),
            ...useMutationOptions
        });
    }

    return {
        useGetQCStandards,
        useGetQCStandardByTag,
        usePostQCStandard,
        usePutQCStandard,
        usePutQCStandardConditionApplications,
        useDeleteQCStandard
    };
}
