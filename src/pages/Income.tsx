import { useContext, useState } from "react";
import { Button, Paper, Stack, Table, Text } from "@mantine/core";
import { ActionButtons, Question } from "../components";
import { MainContext } from "../context/MainContext";
import { scrollToFirstError } from "../utils";

//Income
export function Income() {
  const { dispatch, income, isEligible, hasAnswseredQuestions, destination, navigate, language, getPhrase } = useContext(MainContext);

  const [showErrors, setShowErrors] = useState(false)

  const nextStep = () => {
    if (!hasAnswseredQuestions(['Income'])) { setShowErrors(true); scrollToFirstError(); return }
    dispatch({ type: 'Progress', payload: { smallScreen: { label: getPhrase('Other'), size: 10, useCheckMark: true }, largeScreen: { label: getPhrase('Other'), size: 14 }, color: 'habitatGreen.6' } })
    isEligible(['Income']) ? navigate('MilitarySenior') : navigate('NotEligible')
  }

  const rows = income?.Values.map((i) => (
    <Table.Tr key={i.size} >
      <Table.Td>{i.size}</Table.Td>
      <Table.Td>{i.maxIncome}</Table.Td>
    </Table.Tr>
  ))
  if (destination !== 'Income') return <></>
  return (
    <Paper>
      <Stack p={{ base: 'xs', sm: 'md' }} gap='sm' align='stretch' justify='center'>
        <Question questionKey='Income' show={true} showErrors={showErrors} />
        <Text size='sm'>{income?.IncomeDesc[language]}</Text>
        <Table striped withTableBorder>
          <Table.Thead>
            <Table.Tr>
              <Table.Th>{getPhrase('Family Size')}</Table.Th>
              <Table.Th>{getPhrase('Maximum Income')}</Table.Th>
            </Table.Tr>
          </Table.Thead>
          <Table.Tbody>{rows}</Table.Tbody>
        </Table>
        <ActionButtons><Button size='lg' w={{ base: '100%', sm: 240 }} onClick={() => {
          nextStep()
        }}>{getPhrase('Proceed')}</Button></ActionButtons>
      </Stack>
    </Paper>
  )
}
