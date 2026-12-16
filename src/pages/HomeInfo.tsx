//Own Home and primary residence
//Mobile Home
//Own Site and permanently attached
//Homeowners Insurance

//Address
import { useContext, useState } from "react";
import { Button, Paper, Stack } from "@mantine/core";
import { ActionButtons, Question } from "../components";
import { MainContext } from "../context/MainContext";
import { scrollToFirstError } from "../utils";

export function HomeInfo({ props }: any) {
  const { state, dispatch, isEligible, hasAnswseredQuestions, destination, navigate, getPhrase } = useContext(MainContext);

  const [showErrors, setShowErrors] = useState(false)

  const nextStep = () => {
    let q = ['OwnHome', 'haveIns', 'MfgHome']
    if (state.answers.MfgHome === 'yes') q.push('OwnLot')
    if (!hasAnswseredQuestions(q)) { setShowErrors(true); scrollToFirstError(); return }
    dispatch({ type: 'Progress', payload: { smallScreen: { label: getPhrase('Income'), size: 10, useCheckMark: true }, largeScreen: { label: getPhrase('Income'), size: 14 }, color: 'habitatGreen.6' } })
    isEligible(['OwnHome', 'haveIns', 'MfgHome', 'OwnLot']) ? navigate('Income') : navigate('NotEligible')
  }
  if (destination !== 'HomeInfo') return <></>
  return (
    <Paper>
      <Stack p={{ base: 'xs', sm: 'md' }} gap='sm' align='stretch' justify='center'>
        <Question questionKey='OwnHome' show={true} showErrors={showErrors} />
        <Question questionKey='haveIns' show={true} showErrors={showErrors} />
        <Question questionKey='MfgHome' show={true} showErrors={showErrors} />
        <Question questionKey='OwnLot' show={state.answers.MfgHome === 'yes'} showErrors={showErrors} />
        <ActionButtons><Button size='lg' w={{ base: '100%', sm: 240 }} onClick={() => {
          nextStep()
        }}>
          {getPhrase('Proceed')}
        </Button></ActionButtons>
      </Stack>
    </Paper>
  )
}

