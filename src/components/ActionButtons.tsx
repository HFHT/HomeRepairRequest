import { type ReactNode, useContext } from 'react';
import { Button, Flex, Group, Modal, Text } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import { MainContext } from '../context/MainContext';

type ActionButtonsType = {
  children?: ReactNode // the page's primary button (Proceed / Submit)
}
// Primary page button plus a Restart Application button that clears the context and returns to Start.
export function ActionButtons({ children }: ActionButtonsType) {
  const { dispatch, navigate } = useContext(MainContext);
  const [opened, { open, close }] = useDisclosure(false);
  return (
    <Flex mt='md' gap='sm' justify='center' align='stretch' direction={{ base: 'column', sm: 'row' }} wrap='wrap'>
      <Button size='lg' variant='light' color='habitatRed' w={{ base: '100%', sm: 240 }} onClick={open}>
        Restart Application
      </Button>
      {children}
      <Modal opened={opened} onClose={close} title='Restart Application?' centered>
        <Text>
          Restarting will clear everything you have entered and return you to the beginning of the application.
        </Text>
        <Group justify='flex-end' mt='lg'>
          <Button variant='outline' color='habitatRed' onClick={() => {
            close()
            dispatch({ type: 'reset' })
            navigate('Start')
          }}>Restart</Button>
          <Button variant='outline' color='habitatGreen' onClick={close}>Continue</Button>
        </Group>
      </Modal>
    </Flex>
  )
}
