import { Progress as ManTineProgress } from "@mantine/core";
import { useMediaQuery } from "@mantine/hooks";
import { useContext } from "react";
import { MainContext } from "../context/MainContext";
import type { MainContextStateType } from "../types/contextTypes";

type StepType = MainContextStateType['progressSteps'][number]
type ProgressType = {
    steps: StepType[]
}
export function Progress({ steps }: ProgressType) {
    const { state, getPhrase } = useContext(MainContext)
    // Small screens (below Mantine's 'sm' breakpoint, 48em)
    const small = useMediaQuery('(max-width: 47.99em)', false, { getInitialValueInEffect: false })
    // Before any step is recorded (the Start page) show a single full-width "Begin Submission" bar.
    const beginLabel = getPhrase('Begin Submission') || 'Begin Submission'
    const beginStep: StepType = {
        smallScreen: { label: beginLabel, size: 100, useCheckMark: false },
        largeScreen: { label: beginLabel, size: 100 },
        color: 'habitatGreen.6'
    }
    const progressSteps: StepType[] = state.progressSteps.length > 0 ? state.progressSteps : (steps.length > 0 ? steps : [beginStep])
    return (
        <ManTineProgress.Root mx={{ base: 'xs', sm: 'md' }} >
            {progressSteps.map((s: StepType, idx: number) => {
                const { label, size } = small ? s.smallScreen : s.largeScreen
                const checkOnly = small && s.smallScreen.useCheckMark
                return (
                    <ManTineProgress.Section value={size} color={s.color} key={`${label}${idx.toString()}`}>
                        <ManTineProgress.Label>
                            {checkOnly ? <span role='img' aria-label={label}>✓</span> : label}
                        </ManTineProgress.Label>
                    </ManTineProgress.Section >
                )
            })}
        </ManTineProgress.Root >
    )
}
