import { type ReactNode, useContext } from 'react';
import { Button, Flex } from '@mantine/core';
import { MainContext } from '../context/MainContext';

type ActionButtonsType = {
  children?: ReactNode // the page's primary button (Proceed / Submit)
}
// Primary page button plus a Restart Application button that clears the context and returns to Start.
export function ActionButtons({ children }: ActionButtonsType) {
  const { dispatch, navigate } = useContext(MainContext);
  return (
    <Flex mt='md' gap='sm' justify='center' align='stretch' direction={{ base: 'column', sm: 'row' }} wrap='wrap'>
      <Button size='lg' color='habitatCoolGray' w={{ base: '100%', sm: 240 }} onClick={() => {
        dispatch({ type: 'reset' })
        navigate('Start')
      }}>Restart Application</Button>
      {children}
    </Flex>
  )
}
