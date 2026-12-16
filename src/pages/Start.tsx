//Start
import { useContext } from "react";
import { Badge, Button, Card, Flex, HoverCard, List, Paper, SimpleGrid, Space, Text, Title } from "@mantine/core";
import { MainContext } from "../context/MainContext";
import { theProgram } from "../utils";

type ProgramCardType = {
  title: string, color: string, wait: string, note: string, help: string[],
  items: string[], buttonLabel: string, onSelect: () => void
}
function ProgramCard({ title, color, wait, note, help, items, buttonLabel, onSelect }: ProgramCardType) {
  return (
    <Card padding='md' h='100%' style={{ display: 'flex', flexDirection: 'column', borderTop: `6px solid var(--mantine-color-${color.replace('.', '-')})` }}>
      <Title order={3}>{title}</Title>
      <Text fw={600} mt='xs'>{wait}</Text>
      <Flex align='center' gap={6} mt={4}>
        <Text size='sm'>{note}</Text>
        <HoverCard width={260} shadow='md'>
          <HoverCard.Target>
            <Badge size='md' circle color='gray' style={{ cursor: 'help', flexShrink: 0 }}>?</Badge>
          </HoverCard.Target>
          <HoverCard.Dropdown>
            {help.map((h, i) => <Text size='xs' mt={i ? 'xs' : 0} key={i}>{h}</Text>)}
          </HoverCard.Dropdown>
        </HoverCard>
      </Flex>
      <List size='sm' mt='sm' mb='md'>
        {items.map((it) => <List.Item key={it}>{it}</List.Item>)}
      </List>
      <Button mt='auto' fullWidth onClick={onSelect} color={color}>{buttonLabel}</Button>
    </Card>
  )
}

export function Start({ props }: any) {
  const { state, dispatch, destination, navigate, mobile, getPhrase } = useContext(MainContext);

  const canProceed = (selectedProgram: 'CHR' | 'MHR') => {
    dispatch({ type: 'Program', payload: selectedProgram })
    dispatch({ type: 'Progress', payload: { label: theProgram(selectedProgram, mobile), color: 'cyan', size: 14 } })
    dispatch({ type: 'Progress', payload: { label: getPhrase('Address'), color: 'cyan', size: 14 } })
    return true
  }
  if (destination !== 'Start') return <></>
  return (
    <Paper>
      <Paper shadow='xs' radius='sm' p='sm'>
        <Text>
          The home repair program ensures our neighbors live in safe, decent homes and restores dignity and hope to the
          community. If selected you will work side-by-side with our staff and volunteers.
        </Text>
        <Text mt='sm'>
          We accept applicants whose homes need repair — individuals, seniors, people with disabilities, U.S. veterans,
          multi-generational households and single-parent families. We <b>do not</b> provide emergency repairs. Habitat is an equal housing opportunity provider.
        </Text>
      </Paper>
      <SimpleGrid cols={{ base: 1, sm: state.program === undefined ? 2 : 1 }} spacing='md' mt='lg'>
        {state.program !== 'MHR' &&
          <ProgramCard
            title='Critical Home Repair' color='habitatBlue.5'
            wait='Wait times may be greater than 1 year.'
            note='A lien on your property may be required.'
            help={[
              'Some of our Home Repair programs will require a lien to be placed on your home.',
              'The only way to know is to start the Critical Home Repair request, you will be informed once your program eligibility has been determined.'
            ]}
            items={['AC Repair / Replacement', 'Electrical Safety Issues', 'Home Mobility Modification', 'Plumbing Safety Issues', 'Roofing Repair / Replacement']}
            buttonLabel='Select Critical Home Repair'
            onSelect={() => canProceed('CHR') && navigate('Address')}
          />
        }
        {state.program !== 'CHR' &&
          <ProgramCard
            title='Minor Exterior Home Repair' color='habitatGreen.7'
            wait='Wait times are currently greater than 10 months.'
            note='Home must be safe and have no roof leaks or structural problems.'
            help={[
              'We cannot repair homes with safety, structural, electrical, plumbing, or water leak issues.',
              'If your home has these problems, you may want to look into the Critical Home Repair program.'
            ]}
            items={['Exterior Paint', 'Fence Repair', 'General Yard Clean up', 'Gutter Repair', 'Tree trimming up to 10 feet']}
            buttonLabel='Select Minor Home Repair'
            onSelect={() => canProceed('MHR') && navigate('Address')}
          />
        }
      </SimpleGrid>
      <Space h='lg' />
    </Paper>
  )
}
