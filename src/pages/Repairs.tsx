import { useContext, useState } from "react";
import { scrollToFirstError } from "../utils";
import { Button, Checkbox, Paper, Space, Stack, Table, Text, TextInput } from "@mantine/core";
import { ActionButtons } from "../components";
import { MainContext } from "../context/MainContext";

//Type of repairs
export function Repairs() {
  const { state, dispatch, repairList, programRepairs, isEligible, destination, navigate, language, getPhrase } = useContext(MainContext);
  const [selectedRepairs, setSelectedRepairs] = useState<string[]>([])
  const [showErrors, setShowErrors] = useState(false)
  const noRepairs = showErrors && selectedRepairs.length === 0
  const noDesc = showErrors && !state.selectedRepairsDesc?.trim()

  const addRemoveRepairs = (theRepair: string) => {
    console.log(selectedRepairs, theRepair)
    if (selectedRepairs.includes(theRepair)) {
      setSelectedRepairs(selectedRepairs.filter((r: string) => r !== theRepair))
    } else {
      setSelectedRepairs([...selectedRepairs, theRepair])
    }
  }
  const nextStep = () => {
    if (selectedRepairs.length === 0 || !state.selectedRepairsDesc?.trim()) { setShowErrors(true); scrollToFirstError(); return }
    dispatch({ type: 'selectedRepairs', payload: selectedRepairs })
    isEligible([]) ? navigate('Eligibility') : navigate('NotEligible')
  }

  const rows = programRepairs.map((k) => (
    <Table.Tr key={Object.keys(k)[0]} >
      <Table.Td>
        <Checkbox checked={selectedRepairs.includes(Object.keys(k)[0])} onChange={(e) => addRemoveRepairs(Object.keys(k)[0])} />
      </Table.Td>
      <Table.Td>{Object.entries(k)[0][1][language]}</Table.Td>
    </Table.Tr>
  ))
  if (destination !== 'Repairs') return <></>
  return (
    <Paper>
      <Stack p={{ base: 'xs', sm: 'md' }} gap='sm' align='stretch' justify='center'>
        <Text size='sm'>{repairList?.RepairDesc[language]}</Text>
        <div data-error={noRepairs} style={noRepairs ? { outline: '2px solid var(--mantine-color-error)', borderRadius: 'var(--mantine-radius-md)' } : undefined}>
        <Table striped withTableBorder>
          <Table.Thead>
            <Table.Tr>
              <Table.Th>{getPhrase('Select')}</Table.Th>
              <Table.Th>{getPhrase('Repair Type')}</Table.Th>
            </Table.Tr>
          </Table.Thead>
          <Table.Tbody>{rows}</Table.Tbody>
        </Table>
        </div>
        {noRepairs && <Text size='sm' c='red'>Please select at least one repair type.</Text>}
        <Space h='sm' />
        <TextInput label='Please describe the repairs you are requesting' placeholder="Describe the repairs..."
        withAsterisk data-error={noDesc} error={noDesc ? 'Please describe the repairs you are requesting.' : undefined}
          value={state.selectedRepairsDesc}
          onChange={(e) => dispatch({ type: 'selectedRepairsDesc', payload: e.target.value })}
        />
        <Space h='md' />
        <ActionButtons><Button size='lg' w={{ base: '100%', sm: 240 }} onClick={() => {
          nextStep()
        }}>{getPhrase('Proceed')}</Button></ActionButtons>
      </Stack>
    </Paper>
  )
}
