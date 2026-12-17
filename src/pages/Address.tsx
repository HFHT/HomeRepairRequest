//Address
import { useContext, useEffect, useState } from "react";
import { Button, Center, Paper, Stack, Text } from "@mantine/core";
import { ActionButtons, Question } from "../components";
// Imported directly (not via the components barrel) so the Google Places library stays in the Address chunk
import { GoogleAutocomplete } from "../components/GoogleAutocomplete";
import { MainContext } from "../context/MainContext";
import { CONST_CITY, getAddressComponent, scrollToFirstError } from "../utils";
import { GoogleAddressType } from "../types";

export function Address({ props }: any) {
  const { dispatch, state, zipcodes, isEligible, hasAnswseredQuestions, destination, navigate, getPhrase, setInCity, mobile } = useContext(MainContext);
  const [address, setAddress] = useState<GoogleAddressType | undefined>()
  const [showErrors, setShowErrors] = useState(false)

  const isInCounty = () => {
    if (address === undefined || address?.place === undefined) return false
    return getAddressComponent(address.place, 'administrative_area_level_2') !== 'Pima County'
  }
  const isInCity = () => {
    if (address === undefined || address?.place === undefined) return false
    let theZip = getAddressComponent(address.place, 'postal_code')
    return zipcodes!.filter((zip) => zip.ZIP === theZip).length > 0
  }

  const theProgram = () => {
    if (mobile) return state.program === 'CHR' ? 'Critical' : 'Minor'
    return state.program === 'CHR' ? 'Critical Repair' : 'Minor Repair'
  }
  const nextStep = () => {
    if (!address) { setShowErrors(true); scrollToFirstError(); return }
    let q = ['Emergency', 'Partner']
    if (state.program === 'MHR') q.push('Safe')
    if (isInCity()) q.push('City')
    if (isInCounty()) q.push('County')
    if (!hasAnswseredQuestions(q)) { setShowErrors(true); scrollToFirstError(); return }
    dispatch({ type: 'Progress', payload: { smallScreen: { label: getPhrase('Home'), size: 10, useCheckMark: true }, largeScreen: { label: getPhrase('Home'), size: 14 }, color: 'habitatGreen.6' } })
    setInCity(getAddressComponent(address.place, 'locality') === CONST_CITY)
    isEligible(['Safe', 'County', 'Emergency', 'Partner']) ? navigate('HomeInfo') : navigate('NotEligible')
  }

  useEffect(() => {
    setAddress(undefined)
    // dispatch({ type: 'reset' })
  }, [])
  if (destination !== 'Address') return <></>
  return (
    <Paper >
      <Stack p={{ base: 'xs', sm: 'md' }} gap='sm' align='stretch' justify='center'>
        <Center mt='xs'>
          <Stack gap={4} w='100%' maw={440} data-error={showErrors && !address}>
            <Text fw={600}>Property Address <Text span c='red'>*</Text></Text>
            <GoogleAutocomplete placeholder={`${getPhrase('Address')}...`}
              setAddress={(e: any) => {
                setAddress(e)
                dispatch({ type: 'address', payload: e })
              }} />
            {showErrors && !address && <Text size='sm' c='red'>Please select your address from the list.</Text>}
          </Stack>
        </Center>
        <Question questionKey='Safe' show={state.program === 'MHR' && (!(address === undefined || address?.place === undefined))} showErrors={showErrors} />
        <Question questionKey='County' show={isInCounty()} showErrors={showErrors} />
        <Question questionKey='City' show={isInCity()} showErrors={showErrors} />
        <Question questionKey='Emergency' show={!(address === undefined || address?.place === undefined)} showErrors={showErrors} />
        <Question questionKey='Partner' show={!(address === undefined || address?.place === undefined)} showErrors={showErrors} />
        <ActionButtons><Button size='lg' w={{ base: '100%', sm: 240 }} onClick={() => {
          nextStep()
        }}>{getPhrase('Proceed')}</Button></ActionButtons>
      </Stack>
    </Paper>
  )
}
