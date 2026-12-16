import { Progress as ManTineProgress } from "@mantine/core";
import { useContext } from "react";
import { MainContext } from "../context/MainContext";

type StepType = { label: string, color: string, size: number }
type ProgressType = {
    steps: StepType[]
}
export function Progress({ steps }: ProgressType) {
    const { state, getPhrase } = useContext(MainContext)
    // Before any step is recorded (the Start page) show a single full-width "Begin Submission" bar.
    const beginStep: StepType = { label: getPhrase('Begin Submission') || 'Begin Submission', color: 'habitatGreen.5', size: 100 }
    const progressSteps: StepType[] = state.progressSteps.length > 0 ? state.progressSteps : (steps.length > 0 ? steps : [beginStep])
    return (
        <ManTineProgress.Root mx={{ base: 'xs', sm: 'md' }} mb={4} size='lg'>
            {progressSteps.map((s: StepType, idx: number) => (
                <ManTineProgress.Section value={s.size} color={s.color} key={`${s.label}${idx.toString()}`}>
                    <ManTineProgress.Label>{s.label}</ManTineProgress.Label>
                </ManTineProgress.Section >
            ))}
        </ManTineProgress.Root >
    )
}
