import { useState } from "react";
import { scrollToFirstError } from "../utils";
import { Badge, Box, Button, Card, Center, Divider, Group, LoadingOverlay, Paper, Space, Stack, Text, Title } from "@mantine/core";
import { ActionButtons, Question } from "../components";
import { CONST_MAX_LIEN, RepairProgramsType, useEligibility } from "../hooks";

//--Eligible Home Repair Programs
export function Eligibility() {

  const [showErrors, setShowErrors] = useState(false)
  const { eligiblePrograms, destination, navigate, language, getPhrase, canProceed, isBusy } = useEligibility()

  const badgeInfo = (thePgm: RepairProgramsType) => {
    if (!thePgm.Funding) return { color: 'red', title: 'No Funds' }
    if (thePgm.Supplements.length > 0) return { color: 'cyan', title: 'As-needed' }
    return { color: thePgm.WaitTime.value < 6 ? "green" : 'yellow', title: thePgm.WaitTime.value < 6 ? "Available" : 'Long Wait' }
  }

  const rows = () => (
    eligiblePrograms.programs.map((pgm) => (
      <Card key={pgm._id} padding='md'>
        <Group justify="space-between" mb="xs" wrap="nowrap" align="flex-start">
          <Text fw={500}>{pgm.Description[language]}</Text>
          <Badge color={badgeInfo(pgm).color}>{badgeInfo(pgm).title}</Badge>
        </Group>
        <Text size="sm" c="dimmed">
          {pgm.Eligible[language]}
        </Text>
        <Divider my='xs' />
        <Text size="sm" c="dimmed">
          {pgm.Funding ? pgm.WaitTime[language] : pgm.NoFunds[language]}
        </Text>
      </Card>
    ))
  )

  if (destination !== 'Eligibility') return <></>

  const nextStep = () => {
    const nextPage = canProceed()
    if (!nextPage) { setShowErrors(true); scrollToFirstError(); return }
    navigate(nextPage)
  }

  return (
    <Box pos='relative'>
      <LoadingOverlay visible={isBusy} zIndex={1000} overlayProps={{ radius: "sm", blur: 2 }} />
      <Paper>
        <Stack p={{ base: 'xs', sm: 'md' }} gap='sm' align='stretch' justify='center'>
          <Center>
            <Title order={3}>{eligiblePrograms.title}</Title>
          </Center>
          {rows()}
          <Space h='md' />
          <Question questionKey='Lien' show={eligiblePrograms.lien !== CONST_MAX_LIEN} showErrors={showErrors} />
          <ActionButtons><Button size='lg' w={{ base: '100%', sm: 240 }} onClick={() => nextStep()}>{getPhrase('Proceed')}</Button></ActionButtons>
        </Stack>
      </Paper>
    </Box>
  )
}
