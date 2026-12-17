import { Box, Button, Center, Grid, Group, Input, LoadingOverlay, Modal, NumberInput, Paper, Select, Stack, Text, TextInput, Title } from "@mantine/core";
import { useForm } from "@mantine/form";
import { useContext, useState } from "react";
import { useDisclosure } from "@mantine/hooks";
import { dateFormat, isEmail, isPhone } from "../utils";
import { FormOtherType } from "../types";
import { useSaveForm } from "../hooks";
import { ActionButtons } from "../components";
import { MainContext } from "../context/MainContext";
import PhoneInput from "react-phone-input-2";

const CONST_MAX_OTHERS = 10

//-- Home Repair form
export function RepairForm() {
  const { state, dispatch, getPhrase, destination, navigate } = useContext(MainContext);
  const [saveForm, isBusy] = useSaveForm(false, () => { navigate('ThankYou') })
  const [phone, setPhone] = useState<string>('')
  const [isPhoneValid, setIsPhoneValid] = useState(false)
  const [hasPhoneError, setHasPhoneError] = useState(false)
  const [noEmailOpened, { open: openNoEmail, close: closeNoEmail }] = useDisclosure(false)
  const [others, setOthers] = useState<FormOtherType[]>(Array.from({ length: CONST_MAX_OTHERS }, () => ({ name: '', age: 0, relationship: '' })))
  const form = useForm({
    mode: 'uncontrolled',
    initialValues: { address: state.address?.formatted, mailAddress: '', date: dateFormat(null), phone: '+1', firstName: '', lastName: '', email: '', maritalStatus: '', others: [{}] },
    validate: {
      // Email is optional, but if one is entered it must be valid.
      email: (v) => (v.trim() === '' || isEmail(v)) ? null : 'Please provide a valid eMail.',
      firstName: (v) => v.length > 2 ? null : 'Please provide a First Name.',
      lastName: (v) => v.length > 2 ? null : 'Please provide a Last Name.',
      maritalStatus: (v) => v.length > 0 ? null : 'Please provide your marital status.'
    }
  })

  const showOther = (idx: number) => (((others.findLastIndex((o) => (o.name !== '' || o.relationship !== '')) + 1) > idx))

  const updateOther = (idx: number, patch: Partial<FormOtherType>) =>
    setOthers((prev) => prev.map((o, i) => (i === idx ? { ...o, ...patch } : o)))

  const handleSave = () => {
    form.validate()
    setHasPhoneError(!isPhone(phone))
    console.log(form.isValid(), form.errors)
    if (!form.isValid()) return
    // Warn when no email was given; the applicant can go back and add one or continue without.
    if (form.getValues().email.trim() === '') { openNoEmail(); return }
    doSave()
  }

  const doSave = () => {
    // setFormValues({ ...form.getValues(), phone: phone, others: others })
    dispatch({ type: 'Submit', payload: true })
    saveForm({ ...form.getValues(), phone: phone, others: others.filter((of) => of.name !== '') })
  }

  if (destination !== 'RepairForm') return <></>
  return (
    <Center>
      <Paper w='100%' withBorder={false} bg='transparent'>
        <Box pos='relative'>
          <LoadingOverlay visible={isBusy} zIndex={1000} overlayProps={{ radius: "sm", blur: 2 }} />
          <Paper>
            <Stack p={{ base: 'xs', sm: 'md' }} gap='sm' align='stretch' justify='center'>
              <Center>
                <Title order={3}>{getPhrase('Home Repair Inquiry Form')}</Title>
              </Center>
              <form >
                <div key={form.key('phone')} className={hasPhoneError ? 'intl-phone-error' : ''}>
                  <Input.Label>Phone</Input.Label>
                  <PhoneInput country={'us'} value={phone} inputClass='pickphoneinput' placeholder='Phone'
                    onChange={(p: any) => { setPhone(p); setHasPhoneError(!isPhone(p)); }}
                  />
                  {hasPhoneError && <p className='mantine-InputWrapper-error mantine-TextInput-error'>Please provide a phone number.</p>}
                </div>
                <TextInput
                  {...form.getInputProps('email')}
                  key={form.key('email')}
                  label="Email (optional)"
                  placeholder="handle@xyz.com"
                />
                <Grid >
                  <Grid.Col span={{ base: 12, sm: 5 }}>
                    <TextInput
                      {...form.getInputProps('firstName')}
                      key={form.key('firstName')}
                      label={getPhrase('First Name')}

                    />
                  </Grid.Col>
                  <Grid.Col span={{ base: 12, sm: 7 }}>
                    <TextInput
                      {...form.getInputProps('lastName')}
                      key={form.key('lastName')}
                      label={getPhrase('Last Name')}

                    />
                  </Grid.Col>
                </Grid>
                <Select
                  {...form.getInputProps('maritalStatus')}
                  key={form.key('maritalStatus')}
                  label={getPhrase("What is your Marital Status?")}
                  searchable
                  data={[
                    'Married',
                    'Widowed',
                    'Divorced',
                    'Single',
                    'Seperated',
                    'I prefer not to say'
                  ]}
                />
                <TextInput disabled
                  value={state.address?.formatted}
                  label={getPhrase('Address')}
                />
                <TextInput
                  {...form.getInputProps('address2')}
                  key={form.key('address2')}
                  label={getPhrase('Apartment/Suite/Lot')}
                  placeholder="Apt #..."
                />
                <TextInput
                  {...form.getInputProps('mailAddress')}
                  key={form.key('mailAddress')}
                  label={'Mailing Address, if different than Home Repair Address'}
                />
              </form>
              <div>
                <Input.Label>{getPhrase('Others living in home')}</Input.Label>
                <Stack gap='sm' mt={4}>
                  {others.map((o, idx) => (idx === 0 || showOther(idx - 1)) && (
                    <Grid key={idx} gutter='xs'>
                      <Grid.Col span={{ base: 12, sm: 5 }}>
                        <TextInput placeholder={getPhrase('Name')} aria-label={`${getPhrase('Name')} ${idx + 1}`}
                          value={o.name} onChange={(e) => updateOther(idx, { name: e.target.value })} />
                      </Grid.Col>
                      <Grid.Col span={{ base: 4, sm: 2 }}>
                        <NumberInput placeholder={getPhrase('Age')} aria-label={`${getPhrase('Age')} ${idx + 1}`} min={0} max={110} hideControls
                          value={o.age === 0 ? '' : o.age} onChange={(v) => updateOther(idx, { age: Number(v) })} />
                      </Grid.Col>
                      <Grid.Col span={{ base: 8, sm: 5 }}>
                        <TextInput placeholder={getPhrase('Relationship')} aria-label={`${getPhrase('Relationship')} ${idx + 1}`}
                          value={o.relationship} onChange={(e) => updateOther(idx, { relationship: e.target.value })} />
                      </Grid.Col>
                    </Grid>
                  ))}
                </Stack>
              </div>
              <ActionButtons><Button size='lg' w={{ base: '100%', sm: 320 }} className='white-space-normal' onClick={() => handleSave()}>{getPhrase('Submit Home Repair Inquiry')}</Button></ActionButtons>
              <Modal opened={noEmailOpened} onClose={closeNoEmail} title='No email address provided' centered>
                <Text>
                  Without an email address we cannot send you a confirmation of your inquiry.
                  Would you like to go back and add one, or continue without?
                </Text>
                <Group justify='flex-end' mt='lg'>
                  <Button variant='outline' color='habitatGreen' onClick={closeNoEmail}>Add Email</Button>
                  <Button variant='outline' color='habitatRed' onClick={() => { closeNoEmail(); doSave() }}>Continue without Email</Button>
                </Group>
              </Modal>
            </Stack>
          </Paper>
        </Box>
      </Paper >
    </Center>
  )
}
