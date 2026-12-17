import { Button, Card, Center, List, Paper, Stack, Text, Title } from "@mantine/core";
import { useContext, useEffect } from "react";
import { MainContext } from "../context/MainContext";
import { ActionButtons } from "../components";
import { theProgram, uniqueKey } from "../utils";

export function NotEligible() {
  const { state, dispatch, mobile, otherResouceURL, destination, getPhrase, navigate } = useContext(MainContext);
  useEffect(() => {
    if (destination !== 'NotEligible') return
    dispatch({ type: 'ProgressReset', payload: { smallScreen: { label: '', size: 100, useCheckMark: false }, largeScreen: { label: '', size: 100 }, color: 'red' } })
  }, [destination])

  if (destination !== 'NotEligible') return <></>
  const showCHR = () => {
    if (!state || !state.notEligibleReason || state.notEligibleReason.length > 1) return false
    return state.notEligibleReason[0].altPgm === "CHR"
  }
  return (
    <Center>
      <Paper w='100%' withBorder={false} >
        <Stack p='xs' gap='xs' align='stretch' justify='center'>
          <Center mt='xs'>
            <Title order={3}>{getPhrase('Not Eligible')}</Title>
          </Center>
          <Text>
            We regret to inform you that your application did not qualify for any of our home repair programs.
          </Text>
          {state && state.notEligibleReason && state.notEligibleReason.length > 1 ?
            <Text>The reasons that you do not qualify are:</Text>
            :
            <Text>The reason that you do not qualify is:</Text>
          }
          <List withPadding mr='xs'>
            {state && state.notEligibleReason && state.notEligibleReason.map((em) => (
              <List.Item key={uniqueKey()}>
                <Text>{em.title}</Text>
              </List.Item>
            ))}
          </List>
          {showCHR() &&
            <Button onClick={() => {
              dispatch({ type: 'reset' })
              dispatch({ type: 'Program', payload: 'CHR' })
              // dispatch({ type: 'Progress', payload: { label: theProgram('CHR', mobile), color: 'cyan', size: 14 } })
              // dispatch({ type: 'Progress', payload: { label: getPhrase('Address'), color: 'cyan', size: 14 } })
              navigate('Start')
            }}>Switch to Critical Home Repair</Button>
          }
          <Text>
            To assist you further, we have provided a link to programs offered by other businesses that might better meet your needs.
            You can explore these options using the button below.
          </Text>
          <Button component='a' href={otherResouceURL} target='_blank' rel='noopener noreferrer'
            size='lg' color='habitatGreen' fullWidth rightSection={<span aria-hidden>↗</span>}>
            Other Resources
          </Button>
          <Text>
            Thank you for considering our programs, and we hope you find the right solution soon.
          </Text>
          <ActionButtons />
        </Stack>
      </Paper>
    </Center>
  )
}
