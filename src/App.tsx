import '@mantine/carousel/styles.css';
import '@mantine/notifications/styles.css';
import { Notifications, notifications } from '@mantine/notifications';
import { AppShell, Box, Container, Flex, Loader, LoadingOverlay, Text } from '@mantine/core';
import { useContext } from 'react';
import { useOnline } from './hooks';
import { Header } from './components';
import { MainContext } from './context/MainContext';
import { Main } from './pages';

export function App({ props }: any) {
  const { isBusy } = useContext(MainContext);

  const isOnline = useOnline({
    online: [() => { notifications.show({ color: 'green', title: '🛜 Network Restored', message: 'You are back online! ' }) }],
    offline: [() => { notifications.show({ color: 'red', title: '❗ Network Error', message: 'Connection to the network has been lost! ' }) }]
  });

  const Offline = () => (
    <>
      <Flex gap="md" justify="center" align="center" direction="row" wrap="wrap">
        <Loader color="blue" size='xl' type="dots" />
        <Text size='xl'>Network Offline</Text>
      </Flex>
    </>
  )

  return (
    <div className="app" >
      <AppShell
        header={{ height: { base: 84, sm: 100 } }}
        padding={{ base: 'xs', sm: 'md' }}
      >
        <Header />
        <AppShell.Main>
          <Notifications position="top-right" />
          <Box pos='relative'>
            <LoadingOverlay visible={!isOnline} zIndex={1100} overlayProps={{ radius: "sm", blur: 2 }} loaderProps={{ children: <Offline /> }} />
            <LoadingOverlay visible={isBusy} zIndex={1000} overlayProps={{ radius: "sm", blur: 2 }} />
            <Container size='md' p={0}>
              <Main />
            </Container>
          </Box>
          <Flex justify="center" mt='xl' pb='md'>
            <Text size="xs" >&copy; {new Date().getFullYear()} Habitat for Humanity Tucson&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; Registered 501(c)(3) Charity</Text>
          </Flex>
        </AppShell.Main>
      </AppShell>
    </div>
  );

}

