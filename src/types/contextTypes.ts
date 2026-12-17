import { JSXElementConstructor, ReactElement, ReactFragment, ReactPortal } from "react"
import { DocumentsType, IncomeType, QuestionsType, RepairProgramDownloadType, RepairProgramsType, RepairsType, RepairType, ThankYouHTMLType, ZipCodesType } from "../hooks"
import { GoogleAddressType } from "."

export type MainContexType = {
    state: MainContextStateType,
    dispatch: Function,
    isEligible: Function,
    hasAnswseredQuestions: Function,
    hasDownloads: RepairProgramDownloadType[],
    getPhrase: Function,
    setInCity: Function,
    zipcodes: ZipCodesType[] | undefined,
    questions: QuestionsType[] | undefined,
    otherResouceURL: string | undefined,
    params: MainContextParamType | undefined,
    repairList: RepairsType | undefined,
    documents: DocumentsType[] | undefined,
    programRepairs: RepairType[] | [],
    income: IncomeType | undefined,
    thankYouHTML: ThankYouHTMLType | undefined,
    emailTemplate: string | undefined,
    destination: string,
    navigate: Function,
    language: 'en' | 'es',
    mobile: boolean | undefined,
    isBusy: boolean,
    fingerPrint: number | string | undefined,
    visit: any | undefined
}
export type MainContextStateType = {
    address: GoogleAddressType | undefined,
    answers: { [key: string]: string },
    notEligibleReason: { title: string, altPgm: string | undefined }[],
    eligiblePrograms: RepairProgramsType[],
    program: 'CHR' | 'MHR' | undefined,
    progressSteps: { smallScreen: { label: string, size: number, useCheckMark: boolean }, largeScreen: { label: string, size: number }, color: string }[],
    responses: {
        Emergency: boolean,
        Safe: boolean,
        County: boolean,
        City: boolean,
        OwnHome: boolean,
        haveIns: boolean,
        MfgHome: boolean,
        OwnLot: boolean,
        eligible: boolean
    }
    selectedRepairs: string[],
    selectedRepairsDesc: string,
    resetCount: number   // bumped by 'reset' so pages remount and drop their local state
}
export type MainContextProviderType = {
    children: string | number | boolean | ReactElement<any, string | JSXElementConstructor<any>> | ReactFragment | ReactPortal | null | undefined,
    props: any
}
export type MainContextParamType = {
    pgm: string | boolean,
    lang: 'es' | 'en' | false
    nosave: boolean,
    noemail: boolean
}