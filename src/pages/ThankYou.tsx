import { Fragment, useContext } from "react";
import { MainContext } from "../context/MainContext";
import { Anchor, Button, Center, Divider, Grid, List, Paper, Stack, Text, Title, TypographyStylesProvider } from "@mantine/core";
import { useDownload } from "../hooks";
import { ActionButtons } from "../components";

export function ThankYou() {
  const { state, documents, destination, hasDownloads, thankYouHTML, otherResouceURL, mobile } = useContext(MainContext);
  const { error, downloadFile } = useDownload();

  if (destination !== 'ThankYou') return <></>
  if (!thankYouHTML) return (
    <>
      <h3>Something unexpected happened!</h3>
      <p>Please let us know that a failure to fetch the Thank You statements has happened by sending an email to:</p>
      <p>ITSupport@habitattucson.org</p>
    </>
  )
  const doDownload = (filename: string, url: string) => {
    downloadFile(filename, url)
  }
  const rows = () => hasDownloads.map((dm, idx) => (
    <Fragment key={idx}>
      <Grid.Col span={6}><Text size='sm'>{dm.desc}</Text></Grid.Col>
      <Grid.Col span={5}>
        <Button ml='md' mr='md' variant='light' onClick={() => doDownload(dm.displayName, dm.url)}>{dm.title}</Button>
      </Grid.Col>
    </Fragment>
  ))
  const downloads = () => {
    if (!hasDownloads || hasDownloads.length === 0) return (<></>)
    if (state.eligiblePrograms.find(ep => ep.Funding === true)) {
      return (
        <>
          <Divider />
          <Grid>{rows()}</Grid>
        </>
      )
    }
    const minWaitTimeValue = Math.min(...state.eligiblePrograms.map(item => item.WaitTime.value));
    return (
      <>
        <Divider />
        <Stack p='xs' gap='xs' align='stretch' justify='center'>
          <Text >
            We have a {minWaitTimeValue} month waiting list.
          </Text>
          <Text size='sm'>
            To assist you further, we have provided a link to programs offered by other businesses that might better meet your needs.
            You can explore these options here: <Anchor href={otherResouceURL} target='_blank'>Other Resources</Anchor>.
          </Text>
        </Stack>
      </>
    )

  }
  return (
    <Center>
      <Paper w='100%' withBorder={false} bg='transparent'>
        <Stack p='xs' gap='xs' align='stretch' justify='center'>
          {/* <Center>
            <Title order={3}>Thank You</Title>
          </Center>
          <Text>We have received your Home Repair inquiry.
            We will contact you to discuss how the application process works in greater detail.
          </Text>
          <Text size='sm'>
            You have completed step 1 of the process and will be added to the waitlist.
            Once you are next in line on the waitlist, you will be contacted to fill out the application and
            provide the following paperwork:
          </Text>
          <Text size='sm' mt='xs'>
            Income must be documented for all household members:
          </Text> */}
          <TypographyStylesProvider>
            <div dangerouslySetInnerHTML={{ __html: thankYouHTML.Prepend }} />
          </TypographyStylesProvider>
          <List size='sm'>
            {documents && documents.map((dm, idx) => (
              <List.Item key={idx}>{dm.title}</List.Item>
            ))}
          </List>
          <TypographyStylesProvider>
            <div dangerouslySetInnerHTML={{ __html: thankYouHTML.Append }} />
          </TypographyStylesProvider>
          {/* <Text size='sm'>
            Eligible homeowners whose applications are
            accepted get a home visit from a Habitat Tucson staffer to assess what work must be done.
          </Text>
          <Text size='sm'>
            Please be aware Habitat for Humanity has limited resources so we can only partner with a small
            number of individuals every year. Thank you for understanding.
          </Text> */}
          {downloads()}
        </Stack>
      </Paper>
    </Center>
  )
}
