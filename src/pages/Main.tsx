import { Fragment, lazy, Suspense, useContext, useEffect, useState } from "react";
import { Loader } from "@mantine/core";
import { MainContext } from "../context/MainContext";
// Start and Eligibility load with the app: Start is the first screen and Eligibility
// pre-fetches the repair programs while the user fills in the earlier pages.
import { Eligibility, Start } from ".";

// The remaining pages are split into their own chunks and loaded when first needed.
// They are imported directly (not through the pages barrel) so Vite can split them.
const Address = lazy(() => import("./Address").then(m => ({ default: m.Address })))
const HomeInfo = lazy(() => import("./HomeInfo").then(m => ({ default: m.HomeInfo })))
const Income = lazy(() => import("./Income").then(m => ({ default: m.Income })))
const MilitarySenior = lazy(() => import("./MilitarySenior").then(m => ({ default: m.MilitarySenior })))
const Repairs = lazy(() => import("./Repairs").then(m => ({ default: m.Repairs })))
const RepairForm = lazy(() => import("./RepairForm").then(m => ({ default: m.RepairForm })))
const NotEligible = lazy(() => import("./NotEligible").then(m => ({ default: m.NotEligible })))
const ThankYou = lazy(() => import("./ThankYou").then(m => ({ default: m.ThankYou })))

export function Main() {
    const { destination, state } = useContext(MainContext)
    // Once a page has been visited it stays mounted (each page hides itself when it is not the
    // destination), so its local state survives navigating away and back, as before.
    const [visited, setVisited] = useState<string[]>([destination])
    useEffect(() => {
        setVisited(v => v.includes(destination) ? v : [...v, destination])
    }, [destination])
    // Restart Application: unmount every page so local component state (address, repair picks, ...) is cleared
    useEffect(() => {
        if (state.resetCount > 0) setVisited([])
    }, [state.resetCount])
    const show = (page: string) => visited.includes(page) || destination === page
    return (
        <Fragment key={state.resetCount}>
            <Start />
            <Eligibility />
            <Suspense fallback={<Loader />}>
                {show('Address') && <Address />}
                {show('HomeInfo') && <HomeInfo />}
                {show('Income') && <Income />}
                {show('MilitarySenior') && <MilitarySenior />}
                {show('Repairs') && <Repairs />}
                {show('RepairForm') && <RepairForm />}
                {show('NotEligible') && <NotEligible />}
                {show('ThankYou') && <ThankYou />}
            </Suspense>
        </Fragment>
    )
}
