import { AppShell, Box, Group, Title } from '@mantine/core';
import Logo from '../../assets/Logo';
import { Progress } from '..';

export function Header() {
  return (
    <AppShell.Header bg='habitatBlue.5' c='white' style={{ borderBottom: '4px solid var(--mantine-color-habitatGreen-5)' }}>
      <Group h='100%' px={{ base: 'xs', sm: 'md' }} gap='sm' wrap='nowrap' align='center'>
        <Box w={{ base: 90, sm: 140 }} style={{ flexShrink: 0 }}><Logo colorScheme='dark' /></Box>
        <Title order={1} c='white' fz={{ base: 'h4', sm: 'h2' }} lh={1.2}>Home&nbsp;Repair Inquiry</Title>
      </Group>
      <Progress steps={[]} />
    </AppShell.Header>
  );
};
