
//Military
import { useContext, useState } from "react";
import { Button, Paper, Stack } from "@mantine/core";
import { Question } from "../components";
import { MainContext } from "../context/MainContext";
import { scrollToFirstError } from "../utils";

//Over 55
export function MilitarySenior() {
  const { dispatch, isEligible, hasAnswseredQuestions, destination, navigate, getPhrase } = useContext(MainContext);

  const [showErrors, setShowErrors] = useState(false)

  const nextStep = () => {
    if (!hasAnswseredQuestions(['Vet', 'Over55'])) { setShowErrors(true); scrollToFirstError(); return }
    dispatch({ type: 'Progress', payload: { label: getPhrase('Repairs'), color: 'cyan', size: 14 } })
    isEligible(['Vet', 'Over55']) ? navigate('Repairs') : navigate('NotEligible')
  }
  if (destination !== 'MilitarySenior') return <></>
  return (
      <Paper>
        <Stack p={{ base: 'xs', sm: 'md' }} gap='sm' align='stretch' justify='center'>
          <Question questionKey='Vet' show={true} showErrors={showErrors} />
          <Question questionKey='Over55' show={true} showErrors={showErrors} />
          <Button size='lg' mt='md' mx='auto' w={{ base: '100%', sm: 240 }} onClick={() => {
            nextStep()
          }}>{getPhrase('Proceed')}</Button>
        </Stack>
      </Paper>
  )
}
