import { AppShell, Box, Group } from '@mantine/core';
import Logo from '../../assets/Logo';
import { Progress } from '..';

export function Header() {
  return (
    <AppShell.Header >
      <Group px={{ base: 'xs', sm: 'md' }} py={{ base: 4, sm: 'xs' }} wrap='nowrap' align='center'>
        <Box ><Logo colorScheme='light' /></Box>
      </Group>
      <Progress steps={[]} />
    </AppShell.Header>
  );
};
