import { createFeatureSequenceAPI } from "./src/hooks/features/sequence"
import { createModifyAttributesAPI } from "./src/hooks/attributes/modify";
import { createQueryAttributesAPI} from "./src/hooks/attributes/query_attributes";
import { createAttributeRequestsAPI } from "./src/hooks/attributes/requests";
import { useDeleteFilter, useGetFilters, usePostFilter } from "./src/hooks/filters/filters";
import { createModifyAnnotationsAPI } from "./src/hooks/annotations/annotations";
import { createQueryAnnotationsAPI } from "./src/hooks/annotations/annotations_query";
import { createFeatureInfoAPI } from "./src/hooks/features/info";
import { createSubmissionStateAPI } from "./src/hooks/submissions/state";
import { createSubmissionSamplesAPI } from "./src/hooks/submissions/samples";
import { createQueryUserRolesAPI } from "./src/hooks/users/roles";
import { createSubmissionCommentsAPI } from "./src/hooks/submissions/comments";
import { createCoreUsersAPI } from "./src/hooks/users/users";
import { createModifyTraitsAPI } from "./src/hooks/attributes/traits";
import { createCoreInstrumentsAPI } from "./src/hooks/instruments/instruments";
import { createModifySymptomsAPI } from "./src/hooks/maintenance/symptoms";
import { createQuerySymptomsAPI } from "./src/hooks/maintenance/symptoms_query";
import { createSubmissionQueryAPI } from "./src/hooks/submissions/query";
import { createSubmissionTitleAPI } from "./src/hooks/submissions/title";
import { createSubmissionLinksAPI } from "./src/hooks/submissions/links";
import { createSubmissionSequencesAPI } from "./src/hooks/submissions/sequences";
import { createCoreMaintenanceEventsAPI } from "./src/hooks/maintenance/events";
import { createModifyMaintenanceProceduresAPI } from "./src/hooks/maintenance/procedures";
import { createQueryMaintenanceProceduresAPI} from "./src/hooks/maintenance/procedures_query";
import { createModifySparePartsAPI } from "./src/hooks/maintenance/spareparts";
import { createGetMaintenanceEventStatesAPI } from "./src/hooks/maintenance/states";
import { createModifyExternalServiceAPI  } from "./src/hooks/maintenance/externalservice"; 
import { createQueryExternalServiceAPI } from "./src/hooks/maintenance/externalservice_query";
import { createFeatureCorrelationAPI } from "./src/hooks/features/correlation";
import { createQueryUsersByQueryAPI } from "./src/hooks/users/query_users";
import { createQueryUserCountAPI } from "./src/hooks/users/counts";
import { createQueryUserActiveAPI } from "./src/hooks/users/active";
import { createEditUserAPI } from "./src/hooks/users/edit";
import { createSubmissionCAAPI } from "./src/hooks/submissions/ca";
import { createConditionApplicationAPI } from "./src/hooks/condition_applications/condition_applications";
import { createSampleCoreAPI } from "./src/hooks/samples/samples";
import { createSampleProcessingStatesAPI } from "./src/hooks/samples/processing_states";
import { createMetatextAPI } from "./src/hooks/metatext/metatext";
import { createSubmissionPermissionsAPI } from "./src/hooks/submissions/permissions";
import { createNewsAPI } from "./src/hooks/news/news";
import { createSubmissionUsersAPI } from "./src/hooks/submissions/users";
import { createSubmissionViewsAPI } from "./src/hooks/submissions/views";
import { createSubmissionDurationsAPI } from "./src/hooks/stats/submissions";
import { createProteomeProjectionAPI } from "./src/hooks/stats/projection";
import { createSubmissionQuantificationAPI } from "./src/hooks/submissions/quantifications";
import { createOpenAIAPI } from "./src/hooks/openai/cypher";import { createYearReportAPI } from "./src/hooks/reports/year_report";
import { createSubmissionMetatextAPI} from "./src/hooks/submissions/metatexts";
import { createUserViewsAPI } from "./src/hooks/users/views";
import { createSubmissionCountAPI } from "./src/hooks/submissions/count";
import { createFeatureDataAPI } from "./src/hooks/features/data";
import { createSubmissionAnalysisAPI } from "./src/hooks/submissions/analysis";
import { createSimilarSubmissionsAPI } from "./src/hooks/submissions/similar";
import { createProteinFeatureQueryAPI } from "./src/hooks/features/proteins/query";
import { createSampleCountAPI } from "./src/hooks/samples/count";
import { createQueryTraitsAPI } from "./src/hooks/attributes/requires";
import { createModifyGenotypesAPI } from "./src/hooks/genotypes/insert";
import { createQueryProteomeAPI } from "./src/hooks/proteomes/find";
import { createQueryProteomeCountsAPI } from "./src/hooks/proteomes/count";
import { createPostProteomeAPI, createPostCustomProteinAPI } from "./src/hooks/proteomes/insert";
import { createQueryGenotypesAPI } from "./src/hooks/genotypes/query";
import { createQueryGenotypeConditionApplicationsAPI } from "./src/hooks/genotypes/condition_applications";
import { createQuerySparePartsAPI } from "./src/hooks/maintenance/sparepart_query";
import { createGetInstrumentPermissionsAPI } from "./src/hooks/instruments/permissions";
import { createGetInstrumentSamplesCountAPI } from "./src/hooks/instruments/samples";
import { createFeatureAPI } from "./src/hooks/features/features";
import { createFeaturePairwiseQuantAPI } from "./src/hooks/features/pairwise_quant";
import { createFeatureQuantificationAPI } from "./src/hooks/features/quantifications";
import { createFeaturesProteinsRankingAPI } from "./src/hooks/features/ranking";
import { createProteinFavoriteAPI } from "./src/hooks/features/proteins/favorite";
import { createSubmissionRunlistAPI } from "./src/hooks/submissions/runlist";
import { createSubmissionRankingAPI } from "./src/hooks/submissions/ranking";
import { createStatisticInfoAPI } from "./src/hooks/info/statistics";
import { createKeyFiguresAPI } from "./src/hooks/info/keyfigures";
import { createSubmissionSummaryAPI } from "./src/hooks/submissions/summary";
import { createBackendInfoAPI} from "./src/hooks/info/backend";
import axios from "axios";
import { createAuthenticationAPI } from "./src/hooks/authorization/login";
import { createPATsAPI } from "./src/hooks/authorization/pats";
import { createAuthenticationTokenAPI } from "./src/hooks/authorization/token";
import { createSubmissionCoreAPI } from "./src/hooks/submissions/core";
import { createStateAPI } from "./src/hooks/states/core";
import { createResearchGroupsAPI } from "./src/hooks/researchgroups/researchgroups";
import { createDiseasesAPI } from "./src/hooks/diseases/diseases";
import { createVariantsAPI } from "./src/hooks/variants/variants";
import { createPhenotypesAPI } from "./src/hooks/phenotype/phenotype";
import { createPhenotypeAssociationsAPI } from "./src/hooks/phenotype/phenotype_association";
import { createClinVarAPI } from "./src/hooks/diseases/ClinVar";
import { createQueryCrosslinksAPI } from "./src/hooks/crosslink/crosslink";
import { createQueryExternalResourcesAPI } from "./src/hooks/crosslink/external_resource";
import { createModifyExternalResourcesAPI } from "./src/hooks/crosslink/query_crosslinkresource";
import { create } from "lodash";
import { createAuthenticationMFAAPI } from "./src/hooks/authorization/mfa";
import { createQueryProtocolsAPI } from "./src/hooks/protocols/find";
import { createModifyProtocolAPI } from "./src/hooks/protocols/modify";
import { createSubmissionProtocolsAPI } from "./src/hooks/submissions/protocols";
import { createPrecursorAPI } from "./src/hooks/features/precursors";
import { createPTMSitesAPI } from "./src/hooks/features/ptms";
import { createModifyModificationsAPI } from "./src/hooks/modifications/modify";
import { createQueryModificationsAPI } from "./src/hooks/modifications/query";
import { createPerformanceRunsAPI, createQCStandardsAPI } from "./src/hooks/performance/runs";
import { createPolicyAPI } from "./src/hooks/policy/policy";
import { createImpressumAPI } from "./src/hooks/impressum/impressum";
import { createConsortiumsAPI } from "./src/hooks/consortiums/consortiums";
import { createCollaborationsAPI } from "./src/hooks/collaborations/collaborations";
import { createMessagesAPI } from "./src/hooks/messages/messages";
import { createPlatesAPI } from "./src/hooks/plates/plates";
import { createQueryModularProceduresAPI, createModifyModularProceduresAPI, createExecuteModularProceduresAPI } from "./src/hooks/modular_procedures/modular_procedures";
import { createDepositionRequestsAPI } from "./src/hooks/requests/depositions";
import { createTicketsAPI } from "./src/hooks/tickets/tickets";
import { createModifyNotificationEmailsAPI } from "./src/hooks/notifications/notifications";
axios.defaults.headers.common['Content-Type'] = 'application/json';


export default {
    authorization: {
        token: {
            createAuthenticationTokenAPI
        },
        login: {
            createAuthenticationAPI
        },
        mfa: {
            createAuthenticationMFAAPI
        },
        pats: {
            createPATsAPI
        },
    },
    metatexts: {
        createMetatextAPI
    },
    notifications: {
        createModifyNotificationEmailsAPI
    },
    attributes: {
        createModifyAttributesAPI,
        createQueryAttributesAPI,
        createAttributeRequestsAPI
    },
    condition_applications: {
        createConditionApplicationAPI
    },
    filters: {
        useGetFilters,
        useDeleteFilter,
        usePostFilter
    },
    annotations: {
        createModifyAnnotationsAPI,
        createQueryAnnotationsAPI,
    },
    // info: {
    //     createTermsOfUseAPI,
    // },
    news: {
        createNewsAPI
    },
    users: {
        createCoreUsersAPI,
        createQueryUserRolesAPI,
        createQueryUserCountAPI,
        createQueryUserActiveAPI,
        createEditUserAPI,
        views: {
            createUserViewsAPI
        }
    },
    users_query: {
        createQueryUsersByQueryAPI
    },
    modifications: {
        createModifyModificationsAPI,
        createQueryModificationsAPI
    },
    genotypes: {
        createModifyGenotypesAPI,
        createQueryGenotypesAPI,
        condition_applications : {
            createQueryGenotypeConditionApplicationsAPI
        }
    },
    features: {
        createFeatureSequenceAPI,
        createFeatureInfoAPI,
        createFeatureAPI,
        correlations: {
            createFeatureCorrelationAPI
        },
        data: {
            createFeaturePairwiseQuantAPI,
            createFeatureDataAPI
        },
        proteins: {
            createProteinFeatureQueryAPI,
            createProteinFavoriteAPI
        },
        protein_groups : {
            createFeaturesProteinsRankingAPI
            
        },
        quantification: {
            createFeatureQuantificationAPI
        },
        precursors: {
            createPrecursorAPI
        },
        ptms: {
            createPTMSitesAPI
        }
    },
    performance: {
        runs: {
            createPerformanceRunsAPI
        },
        standards: {
            createQCStandardsAPI
        }
    },
    proteomes: {
        createQueryProteomeAPI,
        createQueryProteomeCountsAPI,
        createPostProteomeAPI,
        createPostCustomProteinAPI
    },
    samples: {
        createSampleCountAPI,
        createSampleCoreAPI,
        processingStates: {
            createSampleProcessingStatesAPI
        },
        // useGetSample,  
        // useGetSampleConditionApplications,
        // useGetSampleGenotype,
        // useInsertSampleGenotype,
        // useUpdateSample,
        // useAddSampleGenotype
    },
    submissions: {
        
        createSubmissionCommentsAPI,
        core: {
            createSubmissionCoreAPI
        },
        title: {
            createSubmissionTitleAPI
        },
        links: {
            createSubmissionLinksAPI
        },
        sequences: {
            createSubmissionSequencesAPI
        },
        summary: {
            createSubmissionSummaryAPI
        },
        samples: {
            createSubmissionSamplesAPI
        },
        states: {

            createSubmissionStateAPI
        },
        query: {
            createSubmissionQueryAPI
        },
        condition_applications: {
            createSubmissionCAAPI
        },
        metatexts: {
            createSubmissionMetatextAPI
            // useGetMetatexts,
            // usePostMetatext
        },
        permissions: {
            createSubmissionPermissionsAPI
        },
        users: {
            createSubmissionUsersAPI
        },
        views: {
            createSubmissionViewsAPI
        },
        quantifications: {
            createSubmissionQuantificationAPI
        },
        // researchaim: {
        //     useGetResearchAim,
        //     usePatchResearchAim
        // },
        counts: {
            createSubmissionCountAPI
        },
        analysis: {
            createSubmissionAnalysisAPI,
            createSimilarSubmissionsAPI,
        },
        statistics: {
            createSubmissionRankingAPI
        },
        protocols: {
            createSubmissionProtocolsAPI
        },
        runlist: {
            createSubmissionRunlistAPI
        }
    },
    states: {
        createStateAPI
    },
    stats: {
        submissions: {
            createSubmissionDurationsAPI
        },
        proteomes: {
            createProteomeProjectionAPI
        }
    },
    traits: {
        createModifyTraitsAPI,
        createQueryTraitsAPI
    },
    maintenance: {
        createCoreMaintenanceEventsAPI,
        procedures: {
            createModifyMaintenanceProceduresAPI,
            createQueryMaintenanceProceduresAPI
        },
        spareparts: {
            createModifySparePartsAPI,
            createQuerySparePartsAPI

        },
        symptoms: {
            createModifySymptomsAPI,
            createQuerySymptomsAPI,
        },
        states: {
            createGetMaintenanceEventStatesAPI
        },

        externalservice: {
            createModifyExternalServiceAPI,
            createQueryExternalServiceAPI,
        },
    },
    openai: {
        createOpenAIAPI
    },
    instruments: {
        createCoreInstrumentsAPI,
        permissions: {
            createGetInstrumentPermissionsAPI
        },
        samples: {
            createGetInstrumentSamplesCountAPI
        }
        
    },
    researchgroups : createResearchGroupsAPI,
    info: {
        createBackendInfoAPI,
        createStatisticInfoAPI,
        createKeyFiguresAPI
    },
    diseases: {
        createDiseasesAPI,
        createClinVarAPI
    },
    variants: {
        createVariantsAPI
    },
    phenotype: {
        createPhenotypesAPI,
        associations: {
            createPhenotypeAssociationsAPI
        }
    },
    protocols: {
        createQueryProtocolsAPI,
        createModifyProtocolAPI
    },
    crosslink: {
        createQueryCrosslinksAPI,
        createQueryExternalResourcesAPI,
        createModifyExternalResourcesAPI
    },
    policy: {
        createPolicyAPI
    },
    impressum: {
        createImpressumAPI
    },
    consortiums: {
        createConsortiumsAPI
    },
    collaborations: {
        createCollaborationsAPI
    },
    messages: {
        createMessagesAPI
    },
    tickets: {
        createTicketsAPI
    },
    plates: {
        createPlatesAPI
    },
    modular_procedures: {
        createQueryModularProceduresAPI,
        createModifyModularProceduresAPI,
        createExecuteModularProceduresAPI
    },
    requests: {
        createDepositionRequestsAPI
    },
    reports: {
        createYearReportAPI
    }   
}